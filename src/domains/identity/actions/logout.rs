use laravel::auth::Auth;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;

pub async fn execute(auth: &Auth<User>, user: &User) -> laravel::Result<()> {
    let event = Event::new("auth.logout").by(user.id, &user.email).on("user", user.id, &user.email);
    record_event::execute(&event).await?;

    auth.logout().await
}
