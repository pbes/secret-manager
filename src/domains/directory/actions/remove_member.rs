use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::{Group, Membership};
use crate::domains::identity::User;

pub async fn execute(admin: &User, group: &Group, membership: Membership) -> laravel::Result<()> {
    let event = Event::new(action::MEMBERSHIP_REMOVED)
        .by(admin.id, &admin.email)
        .on(target_kind::GROUP, group.id, &group.name)
        .with(serde_json::json!({ "user_id": membership.user_id, "role": membership.role }));
    membership.delete().await?;

    record_event::execute(&event).await
}
