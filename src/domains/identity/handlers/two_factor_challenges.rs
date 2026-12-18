use laravel::auth::Auth;
use laravel::inertia;
use laravel::prelude::*;

use super::sessions;
use crate::domains::directory::home;
use crate::domains::identity::User;
use crate::domains::identity::actions::complete_login;
use crate::domains::identity::actions::verify_second_factor::{self, SecondFactor};

pub const PENDING_USER_KEY: &str = "mfa_pending_user_id";

#[laravel::input]
#[validate(anyone)]
pub struct Challenge {
    #[validate(digits(6))]
    code: Option<String>,
    #[validate(max_length(32))]
    recovery_code: Option<String>,
}

pub async fn create(session: Session) -> laravel::Result<Response> {
    if !session.has(PENDING_USER_KEY) {
        return Ok(redirect!(sessions::create).into_response());
    }

    Ok(inertia::render("identity/TwoFactorChallenge", ()).into_response())
}

pub async fn store(auth: Auth<User>, session: Session, Valid(form): Valid<Challenge>) -> laravel::Result<Redirect> {
    let Some(user_id) = session.get::<u64>(PENDING_USER_KEY) else {
        return Ok(redirect!(sessions::create));
    };
    let user = User::find_or_fail(user_id).await?;
    let answer = SecondFactor { code: form.code, recovery_code: form.recovery_code };
    verify_second_factor::execute(&user, &answer).await?;
    session.forget(PENDING_USER_KEY);
    complete_login::execute(&auth, &session, &user).await?;

    Ok(Redirect::intended(home::index, ()))
}
