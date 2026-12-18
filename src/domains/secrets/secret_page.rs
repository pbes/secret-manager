//! Everything the secret detail page shows (never the value itself).

use serde::Serialize;

use super::models::Secret;
use crate::domains::directory::{
    Access, AccessMap, Crumb, Grant, GroupOption, breadcrumbs, editable_groups, path_label,
};

#[derive(Serialize)]
pub struct SecretPage {
    pub secret: Secret,
    pub group_path: String,
    pub breadcrumbs: Vec<Crumb>,
    pub grant: Option<Grant>,
    pub can: Abilities,
    pub versions: Vec<VersionRow>,
    pub move_targets: Vec<GroupOption>,
}

#[derive(Serialize)]
pub struct Abilities {
    pub reveal: bool,
    pub edit: bool,
}

#[derive(Serialize, laravel::db::FromRow)]
pub struct VersionRow {
    pub id: laravel::str::Uuid,
    pub version: i32,
    pub created_at: laravel::time::Timestamp,
    pub created_by: Option<String>,
}

impl SecretPage {
    pub async fn load(access: &AccessMap, secret: Secret) -> laravel::Result<Self> {
        let edit = access.allows(secret.group_id, Access::Editor);
        let can = Abilities { reveal: access.allows(secret.group_id, Access::Viewer), edit };
        let versions = if edit { versions(&secret).await? } else { Vec::new() };

        Ok(Self {
            group_path: path_label(access, secret.group_id),
            breadcrumbs: breadcrumbs(access, secret.group_id),
            grant: access.grant(secret.group_id),
            move_targets: if edit { editable_groups(access, None) } else { Vec::new() },
            secret,
            can,
            versions,
        })
    }
}

async fn versions(secret: &Secret) -> laravel::Result<Vec<VersionRow>> {
    let secret_id = secret.id;

    laravel::db::query!(
        "SELECT v.id, v.version, v.created_at, u.name AS created_by FROM secret_versions v \
         LEFT JOIN users u ON u.id = v.created_by WHERE v.secret_id = {secret_id} ORDER BY v.version DESC"
    )
    .select_as::<VersionRow>()
    .await
}
