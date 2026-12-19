use laravel::stream::TryStreamExt;
use serde::Serialize;

use crate::domains::audit::BusinessLog;
use crate::domains::audit::signing::{self, CanonicalRow};

const CHUNK_SIZE: u64 = 500;

#[derive(Debug, Clone, Serialize)]
pub struct ChainReport {
    pub checked: u64,
    /// The first entry whose hash, link or signature doesn't verify.
    pub first_broken_id: Option<i64>,
}

/// Recomputes every entry's hash and signature, in order, and reports the first break.
pub async fn execute() -> laravel::Result<ChainReport> {
    let key = signing::signing_key()?;
    let mut rows = BusinessLog::query().lazy_by_id(CHUNK_SIZE);
    let mut previous: Option<String> = None;
    let mut checked = 0;

    while let Some(row) = rows.try_next().await? {
        checked += 1;
        if !is_intact(&key, &row, previous.as_deref()) {
            return Ok(ChainReport { checked, first_broken_id: Some(row.id) });
        }
        previous = Some(row.signature);
    }

    Ok(ChainReport { checked, first_broken_id: None })
}

fn is_intact(key: &ed25519_dalek::SigningKey, row: &BusinessLog, previous: Option<&str>) -> bool {
    let hash = signing::row_hash(&canonical(row));

    row.previous_signature.as_deref() == previous
        && hash == row.row_hash
        && signing::verify(key, previous, &hash, &row.signature)
}

fn canonical(row: &BusinessLog) -> CanonicalRow<'_> {
    CanonicalRow {
        occurred_at_us: row.occurred_at.as_microsecond(),
        actor_id: row.actor_id,
        actor_label: row.actor_label.as_deref(),
        impersonated_user_id: row.impersonated_user_id,
        impersonated_user_label: row.impersonated_user_label.as_deref(),
        action: &row.action,
        target_type: row.target_type.as_deref(),
        target_id: row.target_id.as_deref(),
        target_label: row.target_label.as_deref(),
        changes: &row.changes,
        ip_address: row.ip_address.as_deref(),
        user_agent: row.user_agent.as_deref(),
    }
}
