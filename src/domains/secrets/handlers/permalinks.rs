use laravel::inertia::{self, Page};
use laravel::prelude::*;

use crate::domains::directory::{Access, AccessMap};
use crate::domains::identity::User;
use crate::domains::secrets::queries::find_by_key;
use crate::domains::secrets::secret_page::SecretPage;

/// `/s/{key}`: the stable permalink (slug or id) and the secret's detail page.
pub async fn show(Authenticated(user): Authenticated<User>, Params(key): Params<String>) -> laravel::Result<Page> {
    let secret = find_by_key(&key).await?.filter(|secret| !secret.is_deleted()).or_abort(StatusCode::NOT_FOUND)?;
    let access = AccessMap::for_user(&user).await?;
    access.authorize(secret.group_id, Access::Browse)?;
    let page = SecretPage::load(&access, secret).await?;

    Ok(inertia::render("secrets/Show", page))
}
