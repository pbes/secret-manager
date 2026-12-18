use laravel::auth::Auth;
use laravel::prelude::*;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::shared::request_context::IMPERSONATOR_KEY;

/// Returns from impersonating `current` to the admin who started it.
pub async fn execute(auth: &Auth<User>, session: &Session, current: &User) -> laravel::Result<()> {
    let admin_id = session.get::<u64>(IMPERSONATOR_KEY).or_abort(409)?;
    let admin = User::find_or_fail(admin_id).await?;
    let event =
        Event::new("user.impersonation_stopped").by(current.id, &current.email).on("user", current.id, &current.email);
    record_event::execute(&event).await?;
    session.forget(IMPERSONATOR_KEY);

    auth.login(&admin).await
}
