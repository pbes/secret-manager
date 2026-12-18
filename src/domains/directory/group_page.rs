//! Everything the group canvas page shows.

use laravel::str::Uuid;
use serde::Serialize;

use super::access::{Access, AccessMap, Grant};
use super::models::{Group, Membership, MembershipRole};
use super::presenters::{self, Crumb, GroupCard, GroupOption};
use crate::domains::identity::User;
use crate::domains::secrets::{SecretSummary, secret_counts, secret_summaries};

#[derive(Serialize)]
pub struct GroupPage {
    pub group: Group,
    pub grant: Option<Grant>,
    pub granted_by: Option<Crumb>,
    pub breadcrumbs: Vec<Crumb>,
    pub children: Vec<ChildZone>,
    pub secrets: Vec<SecretSummary>,
    pub can: Abilities,
    pub move_targets: Vec<GroupOption>,
    pub members: Option<Vec<MemberRow>>,
    pub users: Option<Vec<UserOption>>,
}

#[derive(Serialize)]
pub struct ChildZone {
    pub group: GroupCard,
    pub secrets: Vec<SecretSummary>,
}

#[derive(Serialize)]
pub struct Abilities {
    pub edit: bool,
    pub manage_members: bool,
    pub create_root: bool,
}

#[derive(Serialize)]
pub struct MemberRow {
    pub membership_id: Uuid,
    pub user_id: u64,
    pub name: String,
    pub email: String,
    pub role: MembershipRole,
}

#[derive(Serialize)]
pub struct UserOption {
    pub id: u64,
    pub name: String,
    pub email: String,
}

impl GroupPage {
    pub async fn load(access: &AccessMap, group: Group) -> laravel::Result<Self> {
        let edit = access.allows(group.id, Access::Editor);
        let grant = access.grant(group.id);
        let (members, users) = admin_lists(access, group.id).await?;

        Ok(Self {
            granted_by: grant.and_then(|grant| grant.granted_by).and_then(|id| crumb(access, id)),
            breadcrumbs: presenters::breadcrumbs(access, group.id),
            children: child_zones(access, group.id).await?,
            secrets: own_secrets(access, group.id).await?,
            can: Abilities { edit, manage_members: access.is_admin, create_root: access.is_admin },
            move_targets: if edit { presenters::editable_groups(access, Some(group.id)) } else { Vec::new() },
            group,
            grant,
            members,
            users,
        })
    }
}

async fn own_secrets(access: &AccessMap, group_id: Uuid) -> laravel::Result<Vec<SecretSummary>> {
    if !access.allows(group_id, Access::Browse) {
        return Ok(Vec::new());
    }

    Ok(secret_summaries(&[group_id]).await?.remove(&group_id).unwrap_or_default())
}

fn crumb(access: &AccessMap, id: Uuid) -> Option<Crumb> {
    access.group(id).map(|group| Crumb { id, name: group.name.clone(), access: access.access(id) })
}

async fn child_zones(access: &AccessMap, parent: Uuid) -> laravel::Result<Vec<ChildZone>> {
    let children = access.visible_children(Some(parent));
    let ids: Vec<Uuid> =
        children.iter().filter(|child| access.allows(child.id, Access::Browse)).map(|child| child.id).collect();
    let counts = secret_counts(&ids).await?;
    let mut previews = secret_summaries(&ids).await?;

    Ok(children
        .into_iter()
        .map(|child| ChildZone {
            group: presenters::card(access, child, &counts),
            secrets: previews.remove(&child.id).unwrap_or_default(),
        })
        .collect())
}

async fn admin_lists(
    access: &AccessMap,
    group_id: Uuid,
) -> laravel::Result<(Option<Vec<MemberRow>>, Option<Vec<UserOption>>)> {
    if !access.is_admin {
        return Ok((None, None));
    }

    Ok((Some(members(group_id).await?), Some(users().await?)))
}

async fn members(group_id: Uuid) -> laravel::Result<Vec<MemberRow>> {
    let memberships = Membership::query().filter(Membership::group_id.eq(group_id)).get().await?;
    let users = User::find_many(memberships.iter().map(|membership| membership.user_id)).await?;

    Ok(memberships
        .into_iter()
        .filter_map(|membership| {
            let user = users.iter().find(|user| user.id == membership.user_id)?;
            Some(MemberRow {
                membership_id: membership.id,
                user_id: user.id,
                name: user.name.clone(),
                email: user.email.clone(),
                role: membership.role,
            })
        })
        .collect())
}

async fn users() -> laravel::Result<Vec<UserOption>> {
    let users = User::query().filter(User::deactivated_at.is_null()).order_by(User::name).get().await?;

    Ok(users.into_iter().map(|user| UserOption { id: user.id, name: user.name, email: user.email }).collect())
}
