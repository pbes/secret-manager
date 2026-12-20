//! The group tree for the sidebar, shared with every signed-in page.

use std::collections::HashMap;

use laravel::str::Uuid;
use serde::Serialize;

use super::access::{Access, AccessMap};
use super::models::Group;
use crate::domains::identity::User;
use crate::domains::secrets::secret_counts;

#[derive(Debug, Serialize)]
pub struct NavGroup {
    pub id: Uuid,
    pub parent_id: Option<Uuid>,
    pub name: String,
    pub access: Option<Access>,
    pub hidden: bool,
    pub secret_count: u64,
    pub depth: usize,
}

/// Every group the user can see, depth-first and sorted by name within each level.
pub async fn navigation(user: &User) -> laravel::Result<Vec<NavGroup>> {
    let access = AccessMap::for_user(user).await?;
    let counts = secret_counts(&access.browsable_ids()).await?;
    let mut groups = Vec::new();
    push_level(&access, &counts, None, &mut groups);

    Ok(groups)
}

fn push_level(access: &AccessMap, counts: &HashMap<Uuid, u64>, parent: Option<Uuid>, out: &mut Vec<NavGroup>) {
    let mut children = access.visible_children(parent);
    children.sort_by_key(|group| group.name.to_lowercase());
    for group in children {
        out.push(nav_group(access, group, counts));
        push_level(access, counts, Some(group.id), out);
    }
}

fn nav_group(access: &AccessMap, group: &Group, counts: &HashMap<Uuid, u64>) -> NavGroup {
    let browsable = access.allows(group.id, Access::Browse);

    NavGroup {
        id: group.id,
        parent_id: group.parent_id,
        name: group.name.clone(),
        access: access.access(group.id),
        hidden: group.hidden,
        secret_count: if browsable { counts.get(&group.id).copied().unwrap_or(0) } else { 0 },
        depth: access.path(group.id).len().saturating_sub(1),
    }
}
