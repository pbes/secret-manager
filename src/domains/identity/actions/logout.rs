use laravel::auth::Auth;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;

pub async fn execute(auth: &Auth<User>, user: &User) -> laravel::Result<()> {
    let event = Event::new(action::AUTH_LOGOUT).by(user.id, &user.email).on(target_kind::USER, user.id, &user.email);
    record_event::execute(&event).await?;

    auth.logout().await
}
