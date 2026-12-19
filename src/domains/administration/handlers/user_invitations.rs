use laravel::inertia;
use laravel::prelude::*;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::{User, issue_invitation};

/// Re-sends the invitation email to a user who hasn't set a password yet.
pub async fn store(Authenticated(admin): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    laravel::abort_if(user.password.is_some(), StatusCode::CONFLICT)?;
    issue_invitation::execute(&user).await?;
    let event = Event::new(action::USER_INVITATION_RESENT).by(admin.id, &admin.email).on(
        target_kind::USER,
        user.id,
        &user.email,
    );
    record_event::execute(&event).await?;
    inertia::flash("toast", "Invitation re-sent.")?;

    Ok(Redirect::back())
}
