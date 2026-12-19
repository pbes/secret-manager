use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use super::filters::LogFilters;
use crate::domains::audit::BusinessLog;

const PAGE_SIZE: u64 = 50;

pub async fn index(Query(filters): Query<LogFilters>) -> laravel::Result<Page> {
    let logs = filters
        .apply(BusinessLog::query())
        .order_by(BusinessLog::id.desc())
        .paginate(PAGE_SIZE)
        .await?
        .with_query_string();
    let actions = known_actions().await?;

    Ok(inertia::render("audit/Index", props! { logs, filters, actions }))
}

async fn known_actions() -> laravel::Result<Vec<String>> {
    laravel::db::query!("SELECT DISTINCT action FROM business_logs ORDER BY action").select_as::<String>().await
}
