use laravel::hash::{self, Password};
use laravel::model::update;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::{Invitation, User};

/// Sets the invited user's first password and closes the invitation.
pub async fn execute(mut invitation: Invitation, password: &Password) -> laravel::Result<User> {
    laravel::abort_unless(invitation.is_usable(), 410)?;
    let mut user = User::find_or_fail(invitation.user_id).await?;
    let hash = hash::make(password).await?;
    update!(user { password: hash }).await?;
    update!(invitation { accepted_at: laravel::now() }).await?;
    let event = Event::new("user.invitation_accepted").by(user.id, &user.email).on("user", user.id, &user.email);
    record_event::execute(&event).await?;

    Ok(user)
}
