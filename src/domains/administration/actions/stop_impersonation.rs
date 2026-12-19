use laravel::auth::Auth;
use laravel::prelude::*;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::shared::request_context::IMPERSONATOR_KEY;

/// Returns from impersonating `current` to the admin who started it.
pub async fn execute(auth: &Auth<User>, session: &Session, current: &User) -> laravel::Result<()> {
    let admin_id = session.get::<u64>(IMPERSONATOR_KEY).or_abort(StatusCode::CONFLICT)?;
    let admin = User::find_or_fail(admin_id).await?;
    let event = Event::new(action::USER_IMPERSONATION_STOPPED).by(current.id, &current.email).on(
        target_kind::USER,
        current.id,
        &current.email,
    );
    record_event::execute(&event).await?;
    session.forget(IMPERSONATOR_KEY);

    auth.login(&admin).await
}
