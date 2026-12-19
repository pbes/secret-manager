use laravel::auth::Passwords;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use super::sessions;
use crate::domains::identity::User;
use crate::domains::identity::actions::reset_password::{self, PasswordReset};
use crate::shared::flash::FLASH_STATUS;

#[laravel::query]
pub struct ResetLink {
    #[default]
    email: String,
}

#[laravel::input]
#[validate(anyone)]
pub struct ResetPasswordForm {
    #[validate(required)]
    token: String,
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required, password, confirmed)]
    password: Password,
}

#[laravel::auth::page(reset_password)]
pub async fn create(
    passwords: Passwords<User>,
    Params(token): Params<String>,
    Query(link): Query<ResetLink>,
) -> laravel::Result<Page> {
    if passwords.validate(&link.email, &token).await?.is_none() {
        return Ok(inertia::render("identity/LinkExpired", ()));
    }
    let email = link.email;

    Ok(inertia::render("identity/ResetPassword", props! { token, email }))
}

pub async fn store(passwords: Passwords<User>, Valid(form): Valid<ResetPasswordForm>) -> laravel::Result<Redirect> {
    let reset = PasswordReset { email: form.email, token: form.token, password: form.password };
    reset_password::execute(&passwords, &reset).await?;
    inertia::flash(FLASH_STATUS, "Your password has been reset. Please sign in.")?;

    Ok(redirect!(sessions::create))
}
