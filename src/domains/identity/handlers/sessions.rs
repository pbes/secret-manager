use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Page};
use laravel::prelude::*;
use laravel::validation::ValidRequest;

use super::two_factor_challenges::{self, PENDING_USER_KEY};
use crate::domains::administration::stop_impersonation;
use crate::domains::directory::home;
use crate::domains::identity::User;
use crate::domains::identity::actions::authenticate_credentials::{self, Credentials};
use crate::domains::identity::actions::{complete_login, logout};
use crate::shared::request_context::IMPERSONATOR_KEY;

#[laravel::input]
#[validate(anyone)]
pub struct Login {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required)]
    password: Password,
}

#[laravel::auth::page(login)]
pub async fn create() -> Page {
    inertia::render("identity/Login", ())
}

pub async fn store(auth: Auth<User>, session: Session, login: ValidRequest<Login>) -> laravel::Result<Redirect> {
    let (form, request) = login.into_parts();
    let credentials = Credentials { email: form.email, password: form.password, ip: request.ip().to_string() };
    let user = authenticate_credentials::execute(&auth, &credentials).await?;
    if user.has_mfa().await? {
        session.regenerate()?;
        session.put(PENDING_USER_KEY, user.id);
        return Ok(redirect!(two_factor_challenges::create));
    }
    complete_login::execute(&auth, &session, &user).await?;

    Ok(Redirect::intended(home::index, ()))
}

pub async fn destroy(
    auth: Auth<User>,
    session: Session,
    Authenticated(user): Authenticated<User>,
) -> laravel::Result<Redirect> {
    if session.has(IMPERSONATOR_KEY) {
        stop_impersonation::execute(&auth, &session, &user).await?;
        return Ok(redirect!(home::index));
    }
    logout::execute(&auth, &user).await?;

    Ok(redirect!(create))
}
