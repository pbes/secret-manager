use laravel::inertia;
use laravel::prelude::*;
use laravel::str::Uuid;

use crate::domains::directory::actions::move_group::{self, GroupMove};
use crate::domains::directory::{Access, AccessMap, Group};
use crate::domains::identity::User;

#[laravel::input]
#[validate(authenticated)]
pub struct MoveForm {
    parent_id: Option<Uuid>,
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut group: Group,
    Valid(form): Valid<MoveForm>,
) -> laravel::Result<Redirect> {
    let access = AccessMap::for_user(&user).await?;
    access.authorize(group.id, Access::Editor)?;
    match form.parent_id {
        Some(parent) => access.authorize(parent, Access::Editor)?,
        None => laravel::abort_unless(user.is_admin(), StatusCode::FORBIDDEN)?,
    }
    let change = GroupMove { group: &mut group, new_parent: form.parent_id, access: &access };
    move_group::execute(&user, change).await?;
    inertia::flash("toast", "Group moved.")?;

    Ok(Redirect::back())
}
