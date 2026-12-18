use laravel::auth::Auth;
use laravel::prelude::*;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::shared::request_context::IMPERSONATOR_KEY;

/// Signs the admin in as `target`, remembering the admin so they can switch back.
pub async fn execute(auth: &Auth<User>, session: &Session, admin: &User, target: &User) -> laravel::Result<()> {
    laravel::abort_if(target.is_admin() || !target.is_active() || target.id == admin.id, 403)?;
    let event =
        Event::new("user.impersonation_started").by(admin.id, &admin.email).on("user", target.id, &target.email);
    record_event::execute(&event).await?;
    session.put(IMPERSONATOR_KEY, admin.id);

    auth.login(target).await
}
