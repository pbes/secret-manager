use laravel::auth::Passwords;
use laravel::inertia::{self, Page};
use laravel::prelude::*;

use crate::domains::identity::User;
use crate::domains::identity::actions::send_password_reset;
use crate::shared::flash::FLASH_STATUS;

#[laravel::input]
#[validate(anyone)]
pub struct ForgotPassword {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
}

pub async fn create() -> Page {
    inertia::render("identity/ForgotPassword", ())
}

pub async fn store(passwords: Passwords<User>, Valid(form): Valid<ForgotPassword>) -> laravel::Result<Redirect> {
    send_password_reset::execute(&passwords, &form.email).await?;
    inertia::flash(FLASH_STATUS, "If that email has an account, we've sent it a reset link.")?;

    Ok(Redirect::back())
}
