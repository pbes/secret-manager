use laravel::prelude::*;
use serde_json::Value;

use super::secret_reveals::expose;
use crate::domains::identity::User;
use crate::domains::secrets::Secret;
use crate::domains::secrets::actions::expose_secret::Exposure;

/// `POST`: returns the current value for the clipboard (logged as `secret.copied`).
pub async fn store(Authenticated(user): Authenticated<User>, secret: Secret) -> laravel::Result<Json<Value>> {
    expose(&user, &secret, Exposure::Copy).await
}
