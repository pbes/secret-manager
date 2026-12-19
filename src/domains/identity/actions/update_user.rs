use laravel::model::update;
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::{Role, User};

pub struct UserChanges {
    pub name: String,
    pub email: String,
    pub role: Role,
}

/// Admin edit of another user's name, email and role.
pub async fn execute(admin: &User, user: &mut User, changes: &UserChanges) -> laravel::Result<()> {
    let demotes = user.is_admin() && changes.role != Role::Admin;
    if demotes && (user.id == admin.id || user.is_last_active_admin().await?) {
        invalid!(role => "You can't demote yourself or the last admin.");
    }
    let before = serde_json::json!({ "name": user.name, "email": user.email, "role": user.role });
    update!(user { name: &changes.name, email: changes.email.to_lowercase(), role: changes.role }).await?;
    let after = serde_json::json!({ "name": user.name, "email": user.email, "role": user.role });
    let event = Event::new(action::USER_UPDATED)
        .by(admin.id, &admin.email)
        .on(target_kind::USER, user.id, &user.email)
        .with(serde_json::json!({ "from": before, "to": after }));

    record_event::execute(&event).await
}
