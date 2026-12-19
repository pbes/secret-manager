use laravel::db;
use laravel::model::update;
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::shared::tokens;

/// Rotating the token signs the user out of every "remember me" device.
const REMEMBER_TOKEN_BYTES: usize = 30;

/// Blocks the account and ends all of its sessions immediately.
pub async fn execute(admin: &User, mut user: User) -> laravel::Result<()> {
    if user.id == admin.id || user.is_last_active_admin().await? {
        invalid!(user => "You can't deactivate yourself or the last admin.");
    }
    update!(user { deactivated_at: laravel::now(), remember_token: tokens::random_hex(REMEMBER_TOKEN_BYTES) }).await?;
    let id = user.id;
    db::query!("DELETE FROM sessions WHERE user_id = {id}").delete().await?;
    let event =
        Event::new(action::USER_DEACTIVATED).by(admin.id, &admin.email).on(target_kind::USER, user.id, &user.email);

    record_event::execute(&event).await
}
