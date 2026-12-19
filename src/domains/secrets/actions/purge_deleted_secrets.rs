use laravel::db;
use laravel::time::Timestamp;

use crate::domains::audit::{Event, action, record_event};

/// Permanently removes secrets (and their versions) trashed before `cutoff`.
pub async fn execute(cutoff: Timestamp) -> laravel::Result<u64> {
    let purged = db::query!("DELETE FROM secrets WHERE deleted_at < {cutoff}").delete().await?;
    let event = Event::new(action::SECRET_PURGED).with(serde_json::json!({ "count": purged, "cutoff": cutoff }));
    record_event::execute(&event).await?;

    Ok(purged)
}
