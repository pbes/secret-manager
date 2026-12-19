use laravel::inertia;
use laravel::prelude::*;

use crate::domains::directory::{Group, restore_group};
use crate::domains::identity::User;

pub async fn store(Authenticated(admin): Authenticated<User>, group: Group) -> laravel::Result<Redirect> {
    laravel::abort_unless(group.is_deleted(), StatusCode::NOT_FOUND)?;
    restore_group::execute(&admin, group).await?;
    inertia::flash("toast", "Group restored.")?;

    Ok(Redirect::back())
}
