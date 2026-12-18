use laravel::inertia;
use laravel::prelude::*;
use laravel::str::Uuid;

use super::permalinks;
use super::secrets::authorize_edit;
use crate::domains::directory::{Access, AccessMap, Group};
use crate::domains::identity::User;
use crate::domains::secrets::Secret;
use crate::domains::secrets::actions::move_secret;

#[laravel::input]
#[validate(authenticated)]
pub struct MoveForm {
    #[validate(required)]
    group_id: Uuid,
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut secret: Secret,
    Valid(form): Valid<MoveForm>,
) -> laravel::Result<Redirect> {
    authorize_edit(&user, &secret).await?;
    AccessMap::for_user(&user).await?.authorize(form.group_id, Access::Editor)?;
    let target = Group::find_or_fail(form.group_id).await?;
    move_secret::execute(&user, &mut secret, &target).await?;
    inertia::flash("toast", "Secret moved.")?;

    Ok(redirect!(permalinks::show, secret.key()))
}
