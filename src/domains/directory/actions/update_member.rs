use laravel::model::update;

use crate::domains::audit::{Event, record_event};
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
    let event = Event::new("membership.updated")
        .by(admin.id, &admin.email)
        .on("group", group.id, &group.name)
        .with(serde_json::json!({ "user_id": membership.user_id, "from": before, "to": role }));

    record_event::execute(&event).await
}
