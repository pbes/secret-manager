use laravel::auth::Auth;
use laravel::hash::Password;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;

/// Changes the signed-in user's password and signs out their other sessions.
pub async fn execute(auth: &Auth<User>, user: &User, password: &Password) -> laravel::Result<()> {
    auth.update_password(password).await?;
    let event =
        Event::new(action::AUTH_PASSWORD_CHANGED).by(user.id, &user.email).on(target_kind::USER, user.id, &user.email);

    record_event::execute(&event).await
}
