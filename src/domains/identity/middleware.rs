use laravel::auth::Auth;
use laravel::http::{Next, middleware};
use laravel::prelude::*;

use super::User;
use super::actions::complete_login::STARTED_AT_KEY;
use super::handlers::{mfa_devices, sessions};
use crate::config::Security;
use crate::shared::flash::FLASH_STATUS;
use crate::shared::request_context::IMPERSONATOR_KEY;

const SECONDS_PER_HOUR: i64 = 3600;

/// With `MFA_REQUIRED`, users without an authenticator can only enrol one.
#[middleware]
pub async fn require_mfa_enrollment(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
    next: Next,
) -> laravel::Result<Response> {
    let required = laravel::config().section::<Security>().mfa_required;
    if required && !session.has(IMPERSONATOR_KEY) && !user.has_mfa().await? {
        return Ok(redirect!(mfa_devices::create).into_response());
    }

    Ok(next.run(request).await)
}

/// Ends sessions older than `SESSION_ABSOLUTE_HOURS`, regardless of activity.
#[middleware]
pub async fn enforce_session_lifetime(
    auth: Auth<User>,
    session: Session,
    request: Request,
    next: Next,
) -> laravel::Result<Response> {
    let now = laravel::now().timestamp().as_second();
    let Some(started_at) = session.get::<i64>(STARTED_AT_KEY) else {
        session.put(STARTED_AT_KEY, now);
        return Ok(next.run(request).await);
    };
    let max_seconds = laravel::config().section::<Security>().session_absolute_hours * SECONDS_PER_HOUR;
    if auth.check().await? && now - started_at > max_seconds {
        auth.logout_current_device().await?;
        laravel::inertia::flash(FLASH_STATUS, "Your session expired. Please sign in again.")?;
        return Ok(redirect!(sessions::create).into_response());
    }

    Ok(next.run(request).await)
}

/// Admins impersonating someone can't change that user's credentials.
#[middleware]
pub async fn forbid_while_impersonating(session: Session, request: Request, next: Next) -> laravel::Result<Response> {
    laravel::abort_if(session.has(IMPERSONATOR_KEY), StatusCode::FORBIDDEN)?;

    Ok(next.run(request).await)
}

#[middleware]
pub async fn require_admin(
    Authenticated(user): Authenticated<User>,
    request: Request,
    next: Next,
) -> laravel::Result<Response> {
    laravel::abort_unless(user.is_admin(), StatusCode::FORBIDDEN)?;

    Ok(next.run(request).await)
}
