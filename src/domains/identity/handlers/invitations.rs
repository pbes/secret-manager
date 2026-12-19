use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::domains::directory::home;
use crate::domains::identity::actions::{accept_invitation, complete_login};
use crate::domains::identity::{Invitation, User};
use crate::shared::tokens;

#[laravel::input]
#[validate(anyone)]
pub struct AcceptInvitation {
    #[validate(required, password, confirmed)]
    password: Password,
}

pub async fn show(Params(token): Params<String>) -> laravel::Result<Page> {
    let Some(invitation) = usable_invitation(&token).await? else {
        return Ok(inertia::render("identity/LinkExpired", ()));
    };
    let user = User::find_or_fail(invitation.user_id).await?;
    let (name, email) = (user.name, user.email);

    Ok(inertia::render("identity/AcceptInvitation", props! { token, name, email }))
}

pub async fn update(
    auth: Auth<User>,
    session: Session,
    Params(token): Params<String>,
    Valid(form): Valid<AcceptInvitation>,
) -> laravel::Result<Redirect> {
    let invitation = usable_invitation(&token).await?.or_abort(StatusCode::GONE)?;
    let user = accept_invitation::execute(invitation, &form.password).await?;
    complete_login::execute(&auth, &session, &user).await?;

    Ok(redirect!(home::index))
}

async fn usable_invitation(token: &str) -> laravel::Result<Option<Invitation>> {
    let found = Invitation::first_where(Invitation::token_hash.eq(tokens::sha256_hex(token))).await?;

    Ok(found.filter(Invitation::is_usable))
}
