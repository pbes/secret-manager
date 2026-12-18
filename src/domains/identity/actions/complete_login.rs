use laravel::auth::Auth;
use laravel::prelude::*;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;

pub const STARTED_AT_KEY: &str = "auth_started_at";

/// Logs `user` in after every required factor passed, and starts the absolute session clock.
pub async fn execute(auth: &Auth<User>, session: &Session, user: &User) -> laravel::Result<()> {
    auth.login(user).await?;
    session.put(STARTED_AT_KEY, laravel::now().timestamp().as_second());
    let event = Event::new("auth.login").by(user.id, &user.email).on("user", user.id, &user.email);

    record_event::execute(&event).await
}
