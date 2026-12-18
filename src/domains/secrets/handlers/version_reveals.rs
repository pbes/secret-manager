use laravel::prelude::*;
use serde_json::{Value, json};

use super::secrets::authorize_edit;
use crate::domains::identity::User;
use crate::domains::secrets::actions::expose_version;
use crate::domains::secrets::{Secret, SecretVersion};

pub async fn store(
    Authenticated(user): Authenticated<User>,
    secret: Secret,
    version: SecretVersion,
) -> laravel::Result<Json<Value>> {
    authorize_edit(&user, &secret).await?;
    let value = expose_version::execute(&user, &secret, version).await?;

    Ok(Json(json!({ "value": value })))
}
