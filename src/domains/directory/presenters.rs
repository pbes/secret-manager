//! Shapes directory data for Inertia pages.

use std::collections::HashMap;

use laravel::str::Uuid;
use serde::Serialize;

use super::access::{Access, AccessMap};
use super::models::Group;

#[derive(Debug, Clone, Serialize)]
pub struct GroupCard {
    pub id: Uuid,
    pub name: String,
    pub description: Option<String>,
    pub hidden: bool,
    pub access: Option<Access>,
    pub child_count: usize,
    pub secret_count: u64,
}

#[derive(Debug, Clone, Serialize)]
pub struct Crumb {
    pub id: Uuid,
    pub name: String,
    pub access: Option<Access>,
}

#[derive(Debug, Clone, Serialize)]
pub struct GroupOption {
    pub id: Uuid,
    pub label: String,
}

pub fn card(access: &AccessMap, group: &Group, secret_counts: &HashMap<Uuid, u64>) -> GroupCard {
    let can_browse = access.allows(group.id, Access::Browse);

    GroupCard {
        id: group.id,
        name: group.name.clone(),
        description: can_browse.then(|| group.description.clone()).flatten(),
        hidden: group.hidden,
        access: access.access(group.id),
        child_count: access.visible_children(Some(group.id)).len(),
        secret_count: if can_browse { secret_counts.get(&group.id).copied().unwrap_or(0) } else { 0 },
    }
}

pub fn breadcrumbs(access: &AccessMap, id: Uuid) -> Vec<Crumb> {
    access
        .path(id)
        .into_iter()
        .map(|group| Crumb { id: group.id, name: group.name.clone(), access: access.access(group.id) })
        .collect()
}

/// Groups the user can edit, labelled with their full path, optionally excluding a subtree.
pub fn editable_groups(access: &AccessMap, excluding: Option<Uuid>) -> Vec<GroupOption> {
    let mut options: Vec<GroupOption> = access
        .browsable_ids()
        .into_iter()
        .filter(|id| access.allows(*id, Access::Editor))
        .filter(|id| excluding.is_none_or(|excluded| !access.is_within(*id, excluded)))
        .map(|id| GroupOption { id, label: path_label(access, id) })
        .collect();
    options.sort_by(|a, b| a.label.cmp(&b.label));

    options
}

pub fn path_label(access: &AccessMap, id: Uuid) -> String {
    access.path(id).iter().map(|group| group.name.as_str()).collect::<Vec<_>>().join(" / ")
}
