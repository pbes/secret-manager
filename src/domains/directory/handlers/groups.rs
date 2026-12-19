use laravel::inertia::{self, Page};
use laravel::prelude::*;
use laravel::str::Uuid;

use super::home;
use crate::domains::directory::actions::create_group::{self, NewGroup};
use crate::domains::directory::actions::delete_group;
use crate::domains::directory::actions::update_group::{self, GroupChanges};
use crate::domains::directory::group_page::GroupPage;
use crate::domains::directory::{Access, AccessMap, Crumb, Group, breadcrumbs};
use crate::domains::identity::User;

#[laravel::input]
#[validate(authenticated)]
pub struct GroupForm {
    parent_id: Option<Uuid>,
    #[validate(required, max_length(255))]
    name: String,
    #[validate(max_length(2000))]
    description: Option<String>,
    #[serde(default)]
    hidden: bool,
}

pub async fn show(Authenticated(user): Authenticated<User>, group: Group) -> laravel::Result<Page> {
    let access = AccessMap::for_user(&user).await?;
    access.authorize(group.id, Access::Crumb)?;
    let page = GroupPage::load(&access, group).await?;

    Ok(inertia::render("directory/Group", page))
}

#[derive(serde::Serialize)]
struct GroupEditPage {
    group: Group,
    breadcrumbs: Vec<Crumb>,
}

pub async fn edit(Authenticated(user): Authenticated<User>, group: Group) -> laravel::Result<Page> {
    let access = AccessMap::for_user(&user).await?;
    access.authorize(group.id, Access::Editor)?;
    let page = GroupEditPage { breadcrumbs: breadcrumbs(&access, group.id), group };

    Ok(inertia::render("directory/GroupEdit", page))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<GroupForm>,
) -> laravel::Result<Redirect> {
    let access = AccessMap::for_user(&user).await?;
    match form.parent_id {
        Some(parent) => access.authorize(parent, Access::Editor)?,
        None => laravel::abort_unless(user.is_admin(), StatusCode::FORBIDDEN)?,
    }
    let input =
        NewGroup { parent_id: form.parent_id, name: form.name, description: form.description, hidden: form.hidden };
    let group = create_group::execute(&user, &input).await?;
    inertia::flash("toast", "Group created.")?;

    Ok(redirect!(show, &group))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut group: Group,
    Valid(form): Valid<GroupForm>,
) -> laravel::Result<Redirect> {
    AccessMap::for_user(&user).await?.authorize(group.id, Access::Editor)?;
    let changes = GroupChanges { name: form.name, description: form.description, hidden: form.hidden };
    update_group::execute(&user, &mut group, &changes).await?;
    inertia::flash("toast", "Group saved.")?;

    Ok(redirect!(show, &group))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, group: Group) -> laravel::Result<Redirect> {
    AccessMap::for_user(&user).await?.authorize(group.id, Access::Editor)?;
    let parent = group.parent_id;
    delete_group::execute(&user, group).await?;
    inertia::flash("toast", "Group moved to the trash.")?;

    Ok(match parent {
        Some(parent) => redirect!(show, parent),
        None => redirect!(home::index),
    })
}
