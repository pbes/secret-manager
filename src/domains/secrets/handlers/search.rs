use laravel::prelude::*;
use laravel::str::Uuid;
use serde::Serialize;
use serde_json::{Value, json};

use crate::domains::directory::{Access, AccessMap, path_label};
use crate::domains::identity::User;
use crate::domains::secrets::Secret;

const LIMIT: usize = 8;

#[laravel::query]
pub struct SearchQuery {
    #[default]
    q: String,
}

#[derive(Serialize)]
struct GroupHit {
    id: Uuid,
    name: String,
    path: String,
}

#[derive(Serialize)]
struct SecretHit {
    id: Uuid,
    key: String,
    name: String,
    public_value: Option<String>,
    group_path: String,
}

/// Permission-filtered search over group and secret names, descriptions and public values.
pub async fn index(
    Authenticated(user): Authenticated<User>,
    Query(query): Query<SearchQuery>,
) -> laravel::Result<Json<Value>> {
    let term = query.q.trim().to_lowercase();
    if term.is_empty() {
        return Ok(Json(json!({ "groups": [], "secrets": [] })));
    }
    let access = AccessMap::for_user(&user).await?;
    let groups = group_hits(&access, &term);
    let secrets = secret_hits(&access, &term).await?;

    Ok(Json(json!({ "groups": groups, "secrets": secrets })))
}

fn group_hits(access: &AccessMap, term: &str) -> Vec<GroupHit> {
    let mut hits: Vec<GroupHit> = access
        .browsable_ids()
        .into_iter()
        .filter_map(|id| access.group(id))
        .filter(|group| matches(term, [Some(&group.name), group.description.as_ref()]))
        .map(|group| GroupHit { id: group.id, name: group.name.clone(), path: path_label(access, group.id) })
        .collect();
    hits.sort_by(|a, b| a.path.cmp(&b.path));
    hits.truncate(LIMIT);

    hits
}

async fn secret_hits(access: &AccessMap, term: &str) -> laravel::Result<Vec<SecretHit>> {
    let candidates = Secret::query()
        .filter(Secret::group_id.is_in(access.browsable_ids()) & Secret::deleted_at.is_null())
        .filter(Secret::name.contains(term) | Secret::description.contains(term) | Secret::public_value.contains(term))
        .order_by(Secret::name)
        .limit(LIMIT as u64)
        .get()
        .await?;

    Ok(candidates
        .into_iter()
        .filter(|secret| access.allows(secret.group_id, Access::Browse))
        .map(|secret| hit(access, secret))
        .collect())
}

fn hit(access: &AccessMap, secret: Secret) -> SecretHit {
    SecretHit {
        id: secret.id,
        key: secret.key(),
        group_path: path_label(access, secret.group_id),
        name: secret.name,
        public_value: secret.public_value,
    }
}

fn matches<'a>(term: &str, fields: impl IntoIterator<Item = Option<&'a String>>) -> bool {
    fields.into_iter().flatten().any(|field| field.to_lowercase().contains(term))
}
