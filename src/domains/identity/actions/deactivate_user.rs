use laravel::db;
use laravel::model::update;
use laravel::validation::invalid;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::shared::tokens;

/// Blocks the account and ends all of its sessions immediately.
pub async fn execute(admin: &User, mut user: User) -> laravel::Result<()> {
    if user.id == admin.id || user.is_last_active_admin().await? {
        invalid!(user => "You can't deactivate yourself or the last admin.");
    }
    update!(user { deactivated_at: laravel::now(), remember_token: tokens::random_hex(30) }).await?;
    let id = user.id;
    db::query!("DELETE FROM sessions WHERE user_id = {id}").delete().await?;
    let event = Event::new("user.deactivated").by(admin.id, &admin.email).on("user", user.id, &user.email);

    record_event::execute(&event).await
}
