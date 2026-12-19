use laravel::inertia;
use laravel::prelude::*;

use crate::domains::identity::User;
use crate::domains::secrets::{Secret, restore_secret};

pub async fn store(Authenticated(admin): Authenticated<User>, secret: Secret) -> laravel::Result<Redirect> {
    laravel::abort_unless(secret.is_deleted(), StatusCode::NOT_FOUND)?;
    restore_secret::execute(&admin, secret).await?;
    inertia::flash("toast", "Secret restored.")?;

    Ok(Redirect::back())
}
