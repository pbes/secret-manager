//! Read models other domains use to show secrets without decrypting anything.

use std::collections::HashMap;

use laravel::str::Uuid;

use super::models::Secret;
use crate::domains::audit::{self, action};

pub type SecretSummary = Secret;

/// Live secrets per group, sorted by name.
pub async fn secret_summaries(group_ids: &[Uuid]) -> laravel::Result<HashMap<Uuid, Vec<SecretSummary>>> {
    if group_ids.is_empty() {
        return Ok(HashMap::new());
    }
    let secrets = Secret::query()
        .filter(Secret::group_id.is_in(group_ids.to_vec()) & Secret::deleted_at.is_null())
        .order_by(Secret::name)
        .get()
        .await?;

    Ok(secrets.into_iter().fold(HashMap::new(), |mut grouped, secret| {
        grouped.entry(secret.group_id).or_insert_with(Vec::new).push(secret);
        grouped
    }))
}

pub async fn secret_counts(group_ids: &[Uuid]) -> laravel::Result<HashMap<Uuid, u64>> {
    let summaries = secret_summaries(group_ids).await?;

    Ok(summaries.into_iter().map(|(id, secrets)| (id, secrets.len() as u64)).collect())
}

/// Resolves a permalink key: a UUID id first, then a (case-insensitive) slug.
pub async fn find_by_key(key: &str) -> laravel::Result<Option<Secret>> {
    if let Ok(id) = key.parse::<Uuid>()
        && let Some(secret) = Secret::find(id).await?
    {
        return Ok(Some(secret));
    }

    Secret::first_where(Secret::slug.eq(key.to_lowercase())).await
}

/// Live secrets `user_id` last revealed or copied, most recent first.
pub async fn recently_used(user_id: u64) -> laravel::Result<Vec<SecretSummary>> {
    let ids: Vec<Uuid> = audit::recent_targets(user_id, &[action::SECRET_REVEALED, action::SECRET_COPIED])
        .await?
        .iter()
        .filter_map(|id| id.parse().ok())
        .collect();
    if ids.is_empty() {
        return Ok(Vec::new());
    }
    let mut secrets =
        Secret::query().filter(Secret::id.is_in(ids.clone()) & Secret::deleted_at.is_null()).get().await?;
    secrets.sort_by_key(|secret| ids.iter().position(|id| *id == secret.id));

    Ok(secrets)
}
