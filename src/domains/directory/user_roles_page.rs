//! A user's direct group memberships, as their own page or an admin's view of it.

use std::collections::HashSet;

use laravel::str::Uuid;
use serde::Serialize;

use super::access::{Access, AccessMap};
use super::models::{Membership, MembershipRole};
use super::presenters::{GroupOption, path_label};
use crate::domains::identity::User;

#[derive(Serialize)]
pub struct UserRolesPage {
    pub member: MemberSummary,
    pub memberships: Vec<RoleRow>,
    /// Groups the user is not yet a direct member of; only sent to admins.
    pub group_options: Option<Vec<GroupOption>>,
    pub can_manage: bool,
    pub is_self: bool,
}

#[derive(Serialize)]
pub struct MemberSummary {
    pub id: u64,
    pub name: String,
    pub email: String,
}

#[derive(Serialize)]
pub struct RoleRow {
    pub membership_id: Uuid,
    pub group_id: Uuid,
    pub group_path: String,
    pub hidden: bool,
    pub role: MembershipRole,
}

impl UserRolesPage {
    pub async fn load(viewer: &User, member: User) -> laravel::Result<Self> {
        let access = AccessMap::for_user(viewer).await?;
        let memberships = role_rows(&access, member.id).await?;
        let taken: HashSet<Uuid> = memberships.iter().map(|row| row.group_id).collect();

        Ok(Self {
            group_options: access.is_admin.then(|| group_options(&access, &taken)),
            can_manage: access.is_admin,
            is_self: viewer.id == member.id,
            member: MemberSummary { id: member.id, name: member.name, email: member.email },
            memberships,
        })
    }
}

/// Memberships of live groups the viewer can see, sorted by path.
async fn role_rows(access: &AccessMap, user_id: u64) -> laravel::Result<Vec<RoleRow>> {
    let memberships = Membership::query().filter(Membership::user_id.eq(user_id)).get().await?;
    let mut rows: Vec<RoleRow> = memberships
        .into_iter()
        .filter_map(|membership| {
            let group = access.group(membership.group_id)?;
            Some(RoleRow {
                membership_id: membership.id,
                group_id: group.id,
                group_path: path_label(access, group.id),
                hidden: group.hidden,
                role: membership.role,
            })
        })
        .collect();
    rows.sort_by(|a, b| a.group_path.cmp(&b.group_path));

    Ok(rows)
}

fn group_options(access: &AccessMap, taken: &HashSet<Uuid>) -> Vec<GroupOption> {
    let mut options: Vec<GroupOption> = access
        .browsable_ids()
        .into_iter()
        .filter(|id| access.allows(*id, Access::Browse) && !taken.contains(id))
        .map(|id| GroupOption { id, label: path_label(access, id) })
        .collect();
    options.sort_by(|a, b| a.label.cmp(&b.label));

    options
}
