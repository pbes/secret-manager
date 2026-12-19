use laravel::prelude::*;
use serde_json::{Value, json};

use crate::domains::directory::{Access, AccessMap};
use crate::domains::identity::User;
use crate::domains::secrets::Secret;
use crate::domains::secrets::actions::expose_secret::{self, Exposure};

/// `POST`: returns the current value for on-screen reveal (logged as `secret.revealed`).
pub async fn store(Authenticated(user): Authenticated<User>, secret: Secret) -> laravel::Result<Json<Value>> {
    expose(&user, &secret, Exposure::Reveal).await
}

pub async fn expose(user: &User, secret: &Secret, exposure: Exposure) -> laravel::Result<Json<Value>> {
    laravel::abort_if(secret.is_deleted(), StatusCode::NOT_FOUND)?;
    AccessMap::for_user(user).await?.authorize(secret.group_id, Access::Viewer)?;
    let value = expose_secret::execute(user, secret, exposure).await?;

    Ok(Json(json!({ "value": value })))
}
