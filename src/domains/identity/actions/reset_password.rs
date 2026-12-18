use laravel::auth::Passwords;
use laravel::hash::Password;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;

pub struct PasswordReset {
    pub email: String,
    pub token: String,
    pub password: Password,
}

/// Sets a new password from a valid reset token; every existing session of the user ends.
pub async fn execute(passwords: &Passwords<User>, reset: &PasswordReset) -> laravel::Result<User> {
    let user = passwords.reset(&reset.email, &reset.token, &reset.password).await?;
    let event = Event::new("auth.password_reset").by(user.id, &user.email).on("user", user.id, &user.email);
    record_event::execute(&event).await?;

    Ok(user)
}
