//! Effective permissions over the group tree for one user.
//!
//! A role applies to the whole subtree; the strongest role on a node or its ancestors wins.
//! Hidden groups are visible to members only; their hidden ancestors appear as name-only crumbs.

use laravel::http::StatusCode;

use std::collections::HashMap;

use laravel::str::Uuid;
use serde::Serialize;

use super::models::{Group, Membership, MembershipRole};
use crate::domains::identity::User;

#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Access {
    /// Name only, as a breadcrumb towards something the user can reach.
    Crumb,
    /// Structure, names, descriptions and public values.
    Browse,
    /// Browse plus secret values.
    Viewer,
    /// Viewer plus changes.
    Editor,
}

#[derive(Clone, Copy, Debug, Serialize)]
pub struct Grant {
    pub access: Access,
    /// The group whose membership grants the role (`None` for admins and browse-only access).
    pub granted_by: Option<Uuid>,
}

const BROWSE: Grant = Grant { access: Access::Browse, granted_by: None };
const CRUMB: Grant = Grant { access: Access::Crumb, granted_by: None };

pub struct AccessMap {
    pub is_admin: bool,
    groups: HashMap<Uuid, Group>,
    children: HashMap<Option<Uuid>, Vec<Uuid>>,
    grants: HashMap<Uuid, Grant>,
}

struct Walk {
    inherited: Option<(MembershipRole, Uuid)>,
    parent_visible: bool,
}

impl AccessMap {
    pub async fn for_user(user: &User) -> laravel::Result<Self> {
        let groups = Group::query().filter(Group::deleted_at.is_null()).order_by(Group::name).get().await?;
        let memberships = Membership::query().filter(Membership::user_id.eq(user.id)).get().await?;
        let roles = memberships.into_iter().map(|membership| (membership.group_id, membership.role)).collect();

        Ok(Self::build(groups, &roles, user.is_admin()))
    }

    pub fn build(groups: Vec<Group>, roles: &HashMap<Uuid, MembershipRole>, is_admin: bool) -> Self {
        let mut children: HashMap<Option<Uuid>, Vec<Uuid>> = HashMap::new();
        for group in &groups {
            children.entry(group.parent_id).or_default().push(group.id);
        }
        let groups = groups.into_iter().map(|group| (group.id, group)).collect();
        let mut map = Self { is_admin, groups, children, grants: HashMap::new() };
        let roots = map.children.get(&None).cloned().unwrap_or_default();
        for root in roots {
            map.walk(root, roles, &Walk { inherited: None, parent_visible: true });
        }
        map.add_crumbs();

        map
    }

    pub fn group(&self, id: Uuid) -> Option<&Group> {
        self.groups.get(&id)
    }

    pub fn grant(&self, id: Uuid) -> Option<Grant> {
        self.grants.get(&id).copied()
    }

    pub fn access(&self, id: Uuid) -> Option<Access> {
        self.grant(id).map(|grant| grant.access)
    }

    pub fn allows(&self, id: Uuid, needed: Access) -> bool {
        self.access(id).is_some_and(|access| access >= needed)
    }

    /// 404 when the group is invisible (or crumb-only for anything beyond a crumb), 403 when visible but not enough.
    pub fn authorize(&self, id: Uuid, needed: Access) -> laravel::Result<()> {
        match self.access(id) {
            None => Err(laravel::abort(StatusCode::NOT_FOUND)),
            Some(Access::Crumb) if needed > Access::Crumb => Err(laravel::abort(StatusCode::NOT_FOUND)),
            Some(access) if access < needed => Err(laravel::abort(StatusCode::FORBIDDEN)),
            Some(_) => Ok(()),
        }
    }

    /// Child groups of `parent` (`None` = roots) the user can at least see as crumbs.
    pub fn visible_children(&self, parent: Option<Uuid>) -> Vec<&Group> {
        let ids = self.children.get(&parent).map_or(&[][..], Vec::as_slice);

        ids.iter().filter(|id| self.grants.contains_key(id)).filter_map(|id| self.groups.get(id)).collect()
    }

    /// The groups from the root down to `id`, inclusive.
    pub fn path(&self, id: Uuid) -> Vec<&Group> {
        let mut path = Vec::new();
        let mut current = self.groups.get(&id);
        while let Some(group) = current {
            path.push(group);
            current = group.parent_id.and_then(|parent| self.groups.get(&parent));
        }
        path.reverse();

        path
    }

    /// True when `ancestor` is `id` itself or one of its ancestors.
    pub fn is_within(&self, id: Uuid, ancestor: Uuid) -> bool {
        self.path(id).iter().any(|group| group.id == ancestor)
    }

    /// Every group id the user can browse (used to filter secrets and search results).
    pub fn browsable_ids(&self) -> Vec<Uuid> {
        self.grants.iter().filter(|(_, grant)| grant.access >= Access::Browse).map(|(id, _)| *id).collect()
    }

    fn walk(&mut self, id: Uuid, roles: &HashMap<Uuid, MembershipRole>, walk: &Walk) {
        let Some(group) = self.groups.get(&id) else {
            return;
        };
        let own = roles.get(&id).map(|role| (*role, id));
        let effective = strongest(walk.inherited, own);
        let visible = self.is_admin || effective.is_some() || (!group.hidden && walk.parent_visible);
        if let Some(grant) = self.grant_for(effective, visible) {
            self.grants.insert(id, grant);
        }
        let next = Walk { inherited: effective, parent_visible: visible };
        for child in self.children.get(&Some(id)).cloned().unwrap_or_default() {
            self.walk(child, roles, &next);
        }
    }

    fn grant_for(&self, effective: Option<(MembershipRole, Uuid)>, visible: bool) -> Option<Grant> {
        if self.is_admin {
            return Some(Grant { access: Access::Editor, granted_by: None });
        }
        match effective {
            Some((MembershipRole::Editor, by)) => Some(Grant { access: Access::Editor, granted_by: Some(by) }),
            Some((MembershipRole::Viewer, by)) => Some(Grant { access: Access::Viewer, granted_by: Some(by) }),
            None => visible.then_some(BROWSE),
        }
    }

    fn add_crumbs(&mut self) {
        let reachable: Vec<Uuid> = self.grants.keys().copied().collect();
        for id in reachable {
            let ancestors: Vec<Uuid> = self.path(id).iter().map(|group| group.id).collect();
            for ancestor in ancestors {
                self.grants.entry(ancestor).or_insert(CRUMB);
            }
        }
    }
}

fn strongest(
    inherited: Option<(MembershipRole, Uuid)>,
    own: Option<(MembershipRole, Uuid)>,
) -> Option<(MembershipRole, Uuid)> {
    match (inherited, own) {
        (Some(inherited), Some(own)) if inherited.0 > own.0 => Some(inherited),
        (_, Some(own)) => Some(own),
        (inherited, None) => inherited,
    }
}
