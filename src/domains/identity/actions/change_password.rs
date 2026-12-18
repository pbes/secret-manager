use laravel::auth::Auth;
use laravel::hash::Password;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;

/// Changes the signed-in user's password and signs out their other sessions.
pub async fn execute(auth: &Auth<User>, user: &User, password: &Password) -> laravel::Result<()> {
    auth.update_password(password).await?;
    let event = Event::new("auth.password_changed").by(user.id, &user.email).on("user", user.id, &user.email);

    record_event::execute(&event).await
}
