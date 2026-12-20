//! Everything the directory home shows: recently used secrets, then each root group as a zone.

use std::collections::HashMap;

use laravel::str::Uuid;
use serde::Serialize;

use super::access::{Access, AccessMap};
use super::presenters::{self, GroupCard, path_label};
use crate::domains::identity::User;
use crate::domains::secrets::{SecretSummary, recently_used, secret_counts};

/// Enough recent secrets for one or two rows of the two-column secret grid.
const RECENT_LIMIT: usize = 4;

#[derive(Serialize)]
pub struct HomePage {
    pub recent: Vec<RecentSecret>,
    pub roots: Vec<RootZone>,
    pub can_create_root: bool,
}

#[derive(Serialize)]
pub struct RecentSecret {
    pub secret: SecretSummary,
    pub group_path: String,
}

#[derive(Serialize)]
pub struct RootZone {
    pub group: GroupCard,
    pub children: Vec<GroupCard>,
}

impl HomePage {
    pub async fn load(user: &User) -> laravel::Result<Self> {
        let access = AccessMap::for_user(user).await?;
        let counts = secret_counts(&access.browsable_ids()).await?;

        Ok(Self {
            recent: recent(&access, user.id).await?,
            roots: root_zones(&access, &counts),
            can_create_root: user.is_admin(),
        })
    }
}

async fn recent(access: &AccessMap, user_id: u64) -> laravel::Result<Vec<RecentSecret>> {
    let secrets = recently_used(user_id).await?;

    Ok(secrets
        .into_iter()
        .filter(|secret| access.allows(secret.group_id, Access::Viewer))
        .take(RECENT_LIMIT)
        .map(|secret| RecentSecret { group_path: path_label(access, secret.group_id), secret })
        .collect())
}

fn root_zones(access: &AccessMap, counts: &HashMap<Uuid, u64>) -> Vec<RootZone> {
    let cards = |parent| {
        access.visible_children(parent).into_iter().map(|group| presenters::card(access, group, counts)).collect()
    };

    access
        .visible_children(None)
        .into_iter()
        .map(|root| RootZone { group: presenters::card(access, root, counts), children: cards(Some(root.id)) })
        .collect()
}
