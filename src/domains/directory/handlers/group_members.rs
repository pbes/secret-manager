use laravel::inertia;
use laravel::prelude::*;

use crate::domains::directory::actions::{add_member, remove_member, update_member};
use crate::domains::directory::{Group, Membership, MembershipRole};
use crate::domains::identity::User;

#[laravel::input]
#[validate(authenticated)]
pub struct NewMemberForm {
    #[validate(required, exists(User::id))]
    user_id: u64,
    #[validate(required)]
    role: MembershipRole,
}

#[laravel::input]
#[validate(authenticated)]
pub struct MemberRoleForm {
    #[validate(required)]
    role: MembershipRole,
}

pub async fn store(
    Authenticated(admin): Authenticated<User>,
    group: Group,
    Valid(form): Valid<NewMemberForm>,
) -> laravel::Result<Redirect> {
    laravel::abort_if(group.is_deleted(), StatusCode::NOT_FOUND)?;
    let member = User::find_or_fail(form.user_id).await?;
    add_member::execute(&admin, &group, &member, form.role).await?;
    inertia::flash("toast", "Member added.")?;

    Ok(Redirect::back())
}

pub async fn update(
    Authenticated(admin): Authenticated<User>,
    group: Group,
    membership: Membership,
    Valid(form): Valid<MemberRoleForm>,
) -> laravel::Result<Redirect> {
    laravel::abort_unless(membership.group_id == group.id, StatusCode::NOT_FOUND)?;
    update_member::execute(&admin, &group, membership, form.role).await?;
    inertia::flash("toast", "Role updated.")?;

    Ok(Redirect::back())
}

pub async fn destroy(
    Authenticated(admin): Authenticated<User>,
    group: Group,
    membership: Membership,
) -> laravel::Result<Redirect> {
    laravel::abort_unless(membership.group_id == group.id, StatusCode::NOT_FOUND)?;
    remove_member::execute(&admin, &group, membership).await?;
    inertia::flash("toast", "Member removed.")?;

    Ok(Redirect::back())
}
