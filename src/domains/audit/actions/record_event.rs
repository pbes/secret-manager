use laravel::db;
use laravel::time::Timestamp;

use crate::domains::audit::Event;
use crate::domains::audit::signing::{self, CanonicalRow};
use crate::shared::request_context::{self, RequestMeta};

const CHAIN_LOCK: i64 = 7_311_001;

/// Appends `event` to the signed business log chain.
pub async fn execute(event: &Event) -> laravel::Result<()> {
    let key = signing::signing_key()?;
    let parties = Parties::resolve(event, &request_context::current()).await?;

    db::transaction(async |tx| {
        db::query!(tx, "SELECT pg_advisory_xact_lock({CHAIN_LOCK})").select().await?;
        let previous = previous_signature().await?;
        let entry = Entry::new(event, &parties, laravel::now().timestamp())?;
        let row_hash = signing::row_hash(&entry.canonical());
        let signature = signing::sign(&key, previous.as_deref(), &row_hash);
        let signed = Signed { previous, row_hash, signature };

        entry.insert(&signed).await
    })
    .await
}

async fn previous_signature() -> laravel::Result<Option<String>> {
    db::query!("SELECT signature FROM business_logs ORDER BY id DESC LIMIT 1").scalar::<String>().await
}

struct Parties {
    actor: Option<(i64, String)>,
    impersonated: Option<(i64, String)>,
    meta: RequestMeta,
}

impl Parties {
    async fn resolve(event: &Event, meta: &RequestMeta) -> laravel::Result<Self> {
        let user = event.user.as_ref().map(|(id, label)| (to_i64(*id), label.clone()));
        let (actor, impersonated) = match (meta.impersonator_id, user) {
            (Some(admin_id), Some(user)) => (Some(user_label(admin_id).await?), Some(user)),
            (_, user) => (user, None),
        };

        Ok(Self { actor, impersonated, meta: meta.clone() })
    }
}

async fn user_label(id: u64) -> laravel::Result<(i64, String)> {
    let id = to_i64(id);
    let email = db::query!("SELECT email FROM users WHERE id = {id}").scalar::<String>().await?;

    Ok((id, email.unwrap_or_default()))
}

fn to_i64(id: u64) -> i64 {
    i64::try_from(id).unwrap_or(i64::MAX)
}

struct Signed {
    previous: Option<String>,
    row_hash: String,
    signature: String,
}

struct Entry<'a> {
    occurred_at: Timestamp,
    event: &'a Event,
    parties: &'a Parties,
    changes: String,
}

impl<'a> Entry<'a> {
    fn new(event: &'a Event, parties: &'a Parties, now: Timestamp) -> laravel::Result<Self> {
        let occurred_at = Timestamp::from_microsecond(now.as_microsecond())?;
        let changes = serde_json::to_string(&event.changes)?;

        Ok(Self { occurred_at, event, parties, changes })
    }

    fn canonical(&self) -> CanonicalRow<'_> {
        let target = self.event.target.as_ref();
        CanonicalRow {
            occurred_at_us: self.occurred_at.as_microsecond(),
            actor_id: self.parties.actor.as_ref().map(|(id, _)| *id),
            actor_label: self.parties.actor.as_ref().map(|(_, label)| label.as_str()),
            impersonated_user_id: self.parties.impersonated.as_ref().map(|(id, _)| *id),
            impersonated_user_label: self.parties.impersonated.as_ref().map(|(_, label)| label.as_str()),
            action: self.event.action,
            target_type: target.map(|target| target.kind),
            target_id: target.map(|target| target.id.as_str()),
            target_label: target.map(|target| target.label.as_str()),
            changes: &self.changes,
            ip_address: self.parties.meta.ip.as_deref(),
            user_agent: self.parties.meta.user_agent.as_deref(),
        }
    }

    async fn insert(&self, signed: &Signed) -> laravel::Result<()> {
        let row = self.canonical();
        let occurred_at = self.occurred_at;
        let (actor_id, actor_label) = (row.actor_id, row.actor_label);
        let (impersonated_id, impersonated_label) = (row.impersonated_user_id, row.impersonated_user_label);
        let (action, target_type, target_id, target_label) =
            (row.action, row.target_type, row.target_id, row.target_label);
        let (changes, ip, agent) = (row.changes, row.ip_address, row.user_agent);
        let (previous, hash, signature) = (&signed.previous, &signed.row_hash, &signed.signature);
        db::query!(
            "INSERT INTO business_logs (occurred_at, actor_id, actor_label, impersonated_user_id, \
             impersonated_user_label, action, target_type, target_id, target_label, changes, ip_address, \
             user_agent, previous_signature, row_hash, signature) VALUES ({occurred_at}, {actor_id}, \
             {actor_label}, {impersonated_id}, {impersonated_label}, {action}, {target_type}, {target_id}, \
             {target_label}, {changes}, {ip}, {agent}, {previous}, {hash}, {signature})"
        )
        .insert()
        .await?;

        Ok(())
    }
}
