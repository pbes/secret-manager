use laravel::inertia;
use laravel::prelude::*;

use crate::domains::identity::{User, deactivate_user, reactivate_user};

pub async fn store(Authenticated(admin): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    deactivate_user::execute(&admin, user).await?;
    inertia::flash("toast", "User deactivated and signed out everywhere.")?;

    Ok(Redirect::back())
}

pub async fn destroy(Authenticated(admin): Authenticated<User>, user: User) -> laravel::Result<Redirect> {
    reactivate_user::execute(&admin, user).await?;
    inertia::flash("toast", "User reactivated.")?;

    Ok(Redirect::back())
}
