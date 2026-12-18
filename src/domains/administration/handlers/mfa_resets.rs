use laravel::inertia;
use laravel::prelude::*;

use crate::domains::identity::{User, reset_mfa};

pub async fn store(Authenticated(admin): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    reset_mfa::execute(&admin, &user).await?;
    inertia::flash("toast", "MFA reset. The user will enrol again at next sign-in.")?;

    Ok(Redirect::back())
}
