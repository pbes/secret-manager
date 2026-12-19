use laravel::model::create;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::{Group, Membership, MembershipRole};
use crate::domains::identity::User;
use crate::shared::validation::unique_as_invalid;

pub async fn execute(admin: &User, group: &Group, member: &User, role: MembershipRole) -> laravel::Result<()> {
    let created = create!(Membership { group_id: group.id, user_id: member.id, role }).await;
    unique_as_invalid(created, "user_id", "This user is already a member of the group.")?;
    let event = Event::new(action::MEMBERSHIP_ADDED)
        .by(admin.id, &admin.email)
        .on(target_kind::GROUP, group.id, &group.name)
        .with(serde_json::json!({ "user": member.email, "role": role }));

    record_event::execute(&event).await
}
