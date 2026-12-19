use laravel::inertia;
use laravel::prelude::*;

use crate::domains::identity::User;
use crate::domains::identity::actions::regenerate_recovery_codes;

pub async fn store(Authenticated(user): Authenticated<User>) -> laravel::Result<Redirect> {
    laravel::abort_unless(user.has_mfa().await?, StatusCode::CONFLICT)?;
    let codes = regenerate_recovery_codes::execute(&user).await?;
    inertia::flash("recoveryCodes", &codes)?;

    Ok(Redirect::back())
}
