use laravel::db::Builder;
use laravel::time::civil::Date;
use laravel::time::{Timestamp, tz::TimeZone};
use serde::Serialize;

use crate::domains::audit::BusinessLog;

#[laravel::query]
#[derive(Serialize)]
pub struct LogFilters {
    pub actor: Option<String>,
    pub action: Option<String>,
    pub target: Option<String>,
    pub from: Option<Date>,
    pub to: Option<Date>,
}

impl LogFilters {
    pub fn apply(&self, query: Builder<BusinessLog>) -> Builder<BusinessLog> {
        query
            .when_some(self.actor.clone(), |query, actor| {
                query.filter(
                    BusinessLog::actor_label.contains(&actor) | BusinessLog::impersonated_user_label.contains(&actor),
                )
            })
            .when_some(self.action.clone(), |query, action| query.filter(BusinessLog::action.eq(action)))
            .when_some(self.target.clone(), |query, target| {
                query.filter(BusinessLog::target_label.contains(&target) | BusinessLog::target_id.eq(target))
            })
            .when_some(self.from.and_then(start_of), |query, from| query.filter(BusinessLog::occurred_at.ge(from)))
            .when_some(self.to.and_then(end_of), |query, to| query.filter(BusinessLog::occurred_at.lt(to)))
    }
}

fn start_of(date: Date) -> Option<Timestamp> {
    date.to_zoned_datetime(TimeZone::UTC).ok().map(|zoned| zoned.timestamp())
}

fn end_of(date: Date) -> Option<Timestamp> {
    date.tomorrow().ok().and_then(start_of)
}
