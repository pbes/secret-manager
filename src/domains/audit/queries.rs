//! Read models other domains use to look back at what a user did.

use crate::domains::audit::BusinessLog;

/// How many of a user's latest entries to scan when collecting distinct targets.
const RECENT_SCAN: u64 = 100;

/// The distinct targets of `user_id`'s own latest `actions` (not done while impersonated), newest first.
pub async fn recent_targets(user_id: u64, actions: &[&str]) -> laravel::Result<Vec<String>> {
    let actor = i64::try_from(user_id).unwrap_or(i64::MAX);
    let actions: Vec<String> = actions.iter().map(|action| (*action).to_owned()).collect();
    let logs = BusinessLog::query()
        .filter(BusinessLog::actor_id.eq(actor) & BusinessLog::impersonated_user_id.is_null())
        .filter(BusinessLog::action.is_in(actions))
        .order_by(BusinessLog::id.desc())
        .limit(RECENT_SCAN)
        .get()
        .await?;

    Ok(distinct(logs.into_iter().filter_map(|log| log.target_id)))
}

fn distinct(ids: impl Iterator<Item = String>) -> Vec<String> {
    let mut seen = Vec::new();
    ids.for_each(|id| {
        if !seen.contains(&id) {
            seen.push(id);
        }
    });

    seen
}
