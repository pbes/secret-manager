use laravel::db;
use laravel::time::Timestamp;

use crate::domains::audit::{Event, action, record_event};

/// Permanently removes groups trashed before `cutoff` that no longer contain anything.
pub async fn execute(cutoff: Timestamp) -> laravel::Result<u64> {
    let mut purged = 0;
    loop {
        let removed = db::query!(
            "DELETE FROM groups g WHERE g.deleted_at < {cutoff} \
             AND NOT EXISTS (SELECT 1 FROM groups c WHERE c.parent_id = g.id) \
             AND NOT EXISTS (SELECT 1 FROM secrets s WHERE s.group_id = g.id)"
        )
        .delete()
        .await?;
        if removed == 0 {
            break;
        }
        purged += removed;
    }
    let event = Event::new(action::GROUP_PURGED).with(serde_json::json!({ "count": purged, "cutoff": cutoff }));
    record_event::execute(&event).await?;

    Ok(purged)
}
