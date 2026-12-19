use laravel::model::update;
use laravel::time::Timestamp;
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::directory::Group;
use crate::domains::identity::User;
use crate::shared::validation::unique_as_invalid;

pub async fn execute(admin: &User, mut group: Group) -> laravel::Result<()> {
    if let Some(parent_id) = group.parent_id {
        let parent = Group::find_or_fail(parent_id).await?;
        if parent.is_deleted() {
            invalid!(group => "Restore the parent group first.");
        }
    }
    let restored = update!(group { deleted_at: None::<Timestamp> }).await;
    unique_as_invalid(restored, "group", "A sibling group with this name exists. Rename it first.")?;
    let event =
        Event::new(action::GROUP_RESTORED).by(admin.id, &admin.email).on(target_kind::GROUP, group.id, &group.name);

    record_event::execute(&event).await
}
