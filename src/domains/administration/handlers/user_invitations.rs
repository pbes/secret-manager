use laravel::inertia;
use laravel::prelude::*;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::{User, issue_invitation};

/// Re-sends the invitation email to a user who hasn't set a password yet.
pub async fn store(Authenticated(admin): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    laravel::abort_if(user.password.is_some(), 409)?;
    issue_invitation::execute(&user).await?;
    let event = Event::new("user.invitation_resent").by(admin.id, &admin.email).on("user", user.id, &user.email);
    record_event::execute(&event).await?;
    inertia::flash("toast", "Invitation re-sent.")?;

    Ok(Redirect::back())
}
