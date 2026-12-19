use laravel::auth::Auth;
use laravel::prelude::*;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::shared::request_context::IMPERSONATOR_KEY;

/// Signs the admin in as `target`, remembering the admin so they can switch back.
pub async fn execute(auth: &Auth<User>, session: &Session, admin: &User, target: &User) -> laravel::Result<()> {
    laravel::abort_if(target.is_admin() || !target.is_active() || target.id == admin.id, StatusCode::FORBIDDEN)?;
    let event = Event::new(action::USER_IMPERSONATION_STARTED).by(admin.id, &admin.email).on(
        target_kind::USER,
        target.id,
        &target.email,
    );
    record_event::execute(&event).await?;
    session.put(IMPERSONATOR_KEY, admin.id);

    auth.login(target).await
}
