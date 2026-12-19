use laravel::mail;
use laravel::model::update;
use laravel::prelude::*;
use laravel::time::civil;

use crate::config::Expiry;
use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::domains::secrets::handlers::permalinks;
use crate::domains::secrets::{Secret, SecretVersion};
use crate::shared::i18n::translate;
use crate::shared::mail::Notice;

#[derive(Debug, Default)]
pub struct ExpiryReport {
    pub warned: usize,
    pub expired: usize,
}

#[derive(Clone, Copy)]
enum Stage {
    /// The expiry date is at most `SECRET_EXPIRY_NOTICE_DAYS` away.
    Expiring,
    /// The expiry date has come.
    Expired,
}

impl Stage {
    fn action(self) -> &'static str {
        match self {
            Self::Expiring => action::SECRET_EXPIRY_WARNED,
            Self::Expired => action::SECRET_EXPIRED,
        }
    }

    fn mail_key(self) -> &'static str {
        match self {
            Self::Expiring => "mail.secret_expiring",
            Self::Expired => "mail.secret_expired",
        }
    }
}

/// Emails each secret's owner once as its expiry date nears, and once when the date comes.
pub async fn execute() -> laravel::Result<ExpiryReport> {
    let today = laravel::time::today();
    let expired = notify_all(due_expired(today).await?, Stage::Expired).await?;
    let warned = notify_all(due_warnings(today).await?, Stage::Expiring).await?;

    Ok(ExpiryReport { warned, expired })
}

async fn due_expired(today: civil::Date) -> laravel::Result<Vec<Secret>> {
    let due = Secret::deleted_at.is_null() & Secret::expires_on.le(today) & Secret::expired_notified_at.is_null();

    Secret::query().filter(due).get().await
}

async fn due_warnings(today: civil::Date) -> laravel::Result<Vec<Secret>> {
    let horizon = today.plus(laravel::config().section::<Expiry>().notice_days.days());
    let window = Secret::expires_on.gt(today) & Secret::expires_on.le(horizon);
    let due = Secret::deleted_at.is_null() & window & Secret::expiry_warned_at.is_null();

    Secret::query().filter(due).get().await
}

async fn notify_all(secrets: Vec<Secret>, stage: Stage) -> laravel::Result<usize> {
    let count = secrets.len();
    for mut secret in secrets {
        notify(&mut secret, stage).await?;
    }

    Ok(count)
}

async fn notify(secret: &mut Secret, stage: Stage) -> laravel::Result<()> {
    let owner = owner(secret).await?;
    if let Some(owner) = &owner {
        let url = route!(permalinks::show, secret.key())?;
        mail::to(owner).send(notice(owner, secret, stage, url).into_message()).await?;
    }
    mark(secret, stage).await?;
    let changes = serde_json::json!({ "expires_on": secret.expires_on, "owner": owner.map(|owner| owner.email) });
    let event = Event::new(stage.action()).on(target_kind::SECRET, secret.id, &secret.name).with(changes);

    record_event::execute(&event).await
}

/// The owner is whoever created the secret; once they're gone or deactivated, nobody is emailed.
async fn owner(secret: &Secret) -> laravel::Result<Option<User>> {
    let versions = SecretVersion::query().filter(SecretVersion::secret_id.eq(secret.id));
    let first = versions.order_by(SecretVersion::version).first().await?;
    let Some(author) = first.and_then(|version| version.created_by) else {
        return Ok(None);
    };

    Ok(User::find(author).await?.filter(User::is_active))
}

async fn mark(secret: &mut Secret, stage: Stage) -> laravel::Result<()> {
    let now = laravel::now().timestamp();
    match stage {
        Stage::Expiring => update!(secret { expiry_warned_at: now }).await,
        Stage::Expired => update!(secret { expired_notified_at: now }).await,
    }
}

fn notice(owner: &User, secret: &Secret, stage: Stage, url: String) -> Notice {
    let date = secret.expires_on.map_or_else(String::new, |date| date.to_string());
    let t = |key: &str| {
        let text = translate(&owner.language, &format!("{}.{key}", stage.mail_key()));
        text.replace(":name", &secret.name).replace(":date", &date)
    };

    Notice { subject: t("subject"), heading: t("heading"), lines: vec![t("body")], action: Some((t("action"), url)) }
}
