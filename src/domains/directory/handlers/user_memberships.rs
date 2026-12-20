use laravel::inertia::{self, Page};
use laravel::prelude::*;

use crate::domains::directory::actions::{add_member, remove_member};
use crate::domains::directory::user_roles_page::UserRolesPage;
use crate::domains::directory::{Group, Membership, MembershipRole};
use crate::domains::identity::User;

#[laravel::input]
#[validate(authenticated)]
pub struct NewAssignmentForm {
    #[validate(required, exists(Group::id))]
    group_id: laravel::str::Uuid,
    #[validate(required)]
    role: MembershipRole,
}

/// `GET`: a user's group roles; admins see anyone's, everyone else only their own (read-only).
pub async fn index(Authenticated(viewer): Authenticated<User>, member: User) -> laravel::Result<Page> {
    laravel::abort_unless(viewer.is_admin() || viewer.id == member.id, StatusCode::FORBIDDEN)?;

    Ok(inertia::render("directory/UserRoles", UserRolesPage::load(&viewer, member).await?))
}

pub async fn store(
    Authenticated(admin): Authenticated<User>,
    member: User,
    Valid(form): Valid<NewAssignmentForm>,
) -> laravel::Result<Redirect> {
    let group = Group::find_or_fail(form.group_id).await?;
    laravel::abort_if(group.is_deleted(), StatusCode::NOT_FOUND)?;
    add_member::execute(&admin, &group, &member, form.role).await?;
    inertia::flash("toast", "Role assigned.")?;

    Ok(Redirect::back())
}

pub async fn destroy(
    Authenticated(admin): Authenticated<User>,
    member: User,
    membership: Membership,
) -> laravel::Result<Redirect> {
    laravel::abort_unless(membership.user_id == member.id, StatusCode::NOT_FOUND)?;
    let group = Group::find_or_fail(membership.group_id).await?;
    remove_member::execute(&admin, &group, membership).await?;
    inertia::flash("toast", "Role revoked.")?;

    Ok(Redirect::back())
}
