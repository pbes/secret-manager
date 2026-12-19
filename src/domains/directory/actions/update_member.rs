use laravel::model::update;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::{Group, Membership, MembershipRole};
use crate::domains::identity::User;

pub async fn execute(
    admin: &User,
    group: &Group,
    mut membership: Membership,
    role: MembershipRole,
) -> laravel::Result<()> {
    let before = membership.role;
    update!(membership { role }).await?;
    let event = Event::new(action::MEMBERSHIP_UPDATED)
        .by(admin.id, &admin.email)
        .on(target_kind::GROUP, group.id, &group.name)
        .with(serde_json::json!({ "user_id": membership.user_id, "from": before, "to": role }));

    record_event::execute(&event).await
}
