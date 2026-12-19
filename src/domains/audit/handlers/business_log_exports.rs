use laravel::http::Download;
use laravel::prelude::*;

use super::filters::LogFilters;
use crate::domains::audit::{BusinessLog, Event, action, record_event};
use crate::domains::identity::User;

const HEADER: &str =
    "id,occurred_at,actor,impersonated_user,action,target_type,target_id,target_label,changes,ip_address,user_agent\n";

pub async fn show(
    Authenticated(user): Authenticated<User>,
    Query(filters): Query<LogFilters>,
) -> laravel::Result<Download> {
    let logs = filters.apply(BusinessLog::query()).order_by(BusinessLog::id).get().await?;
    let csv = logs.iter().fold(HEADER.to_owned(), |csv, log| csv + &row(log));
    let event = Event::new(action::AUDIT_EXPORTED)
        .by(user.id, &user.email)
        .with(serde_json::json!({ "rows": logs.len(), "filters": filters }));
    record_event::execute(&event).await?;

    Ok(Download::new("business-log.csv", csv))
}

fn row(log: &BusinessLog) -> String {
    let fields = [
        log.id.to_string(),
        log.occurred_at.to_string(),
        log.actor_label.clone().unwrap_or_default(),
        log.impersonated_user_label.clone().unwrap_or_default(),
        log.action.clone(),
        log.target_type.clone().unwrap_or_default(),
        log.target_id.clone().unwrap_or_default(),
        log.target_label.clone().unwrap_or_default(),
        log.changes.clone(),
        log.ip_address.clone().unwrap_or_default(),
        log.user_agent.clone().unwrap_or_default(),
    ];

    fields.iter().map(|field| escape(field)).collect::<Vec<_>>().join(",") + "\n"
}

fn escape(field: &str) -> String {
    let neutralized = if field.starts_with(['=', '+', '-', '@']) { format!("'{field}") } else { field.to_owned() };

    format!("\"{}\"", neutralized.replace('"', "\"\""))
}
