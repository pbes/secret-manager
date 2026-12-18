use laravel::inertia;
use laravel::prelude::*;

use super::permalinks;
use crate::domains::directory::{Access, AccessMap, Group, groups};
use crate::domains::identity::User;
use crate::domains::secrets::Secret;
use crate::domains::secrets::actions::create_secret::{self, NewSecret};
use crate::domains::secrets::actions::delete_secret;
use crate::domains::secrets::actions::update_secret::{self, SecretChanges};

#[laravel::input]
#[validate(authenticated)]
pub struct NewSecretForm {
    #[validate(required, max_length(255))]
    name: String,
    #[validate(max_length(2000))]
    description: Option<String>,
    #[validate(max_length(2000))]
    public_value: Option<String>,
    #[validate(max_length(100), regex(r"\A[a-zA-Z0-9][a-zA-Z0-9-]*\z"))]
    slug: Option<String>,
    #[validate(required, max_length(65536))]
    value: String,
}

#[laravel::input]
#[validate(authenticated)]
pub struct SecretForm {
    #[validate(required, max_length(255))]
    name: String,
    #[validate(max_length(2000))]
    description: Option<String>,
    #[validate(max_length(2000))]
    public_value: Option<String>,
    #[validate(max_length(100), regex(r"\A[a-zA-Z0-9][a-zA-Z0-9-]*\z"))]
    slug: Option<String>,
    #[validate(max_length(65536))]
    value: Option<String>,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    group: Group,
    Valid(form): Valid<NewSecretForm>,
) -> laravel::Result<Redirect> {
    laravel::abort_if(group.is_deleted(), 404)?;
    AccessMap::for_user(&user).await?.authorize(group.id, Access::Editor)?;
    let input = NewSecret {
        group_id: group.id,
        name: form.name,
        description: form.description,
        public_value: form.public_value,
        slug: form.slug,
        value: form.value,
    };
    let secret = create_secret::execute(&user, &input).await?;
    inertia::flash("toast", "Secret created.")?;

    Ok(redirect!(permalinks::show, secret.key()))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut secret: Secret,
    Valid(form): Valid<SecretForm>,
) -> laravel::Result<Redirect> {
    authorize_edit(&user, &secret).await?;
    let changes = SecretChanges {
        name: form.name,
        description: form.description,
        public_value: form.public_value,
        slug: form.slug,
        value: form.value,
    };
    update_secret::execute(&user, &mut secret, &changes).await?;
    inertia::flash("toast", "Secret saved.")?;

    Ok(redirect!(permalinks::show, secret.key()))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, secret: Secret) -> laravel::Result<Redirect> {
    authorize_edit(&user, &secret).await?;
    let group_id = secret.group_id;
    delete_secret::execute(&user, secret).await?;
    inertia::flash("toast", "Secret moved to the trash.")?;

    Ok(redirect!(groups::show, group_id))
}

pub async fn authorize_edit(user: &User, secret: &Secret) -> laravel::Result<()> {
    laravel::abort_if(secret.is_deleted(), 404)?;

    AccessMap::for_user(user).await?.authorize(secret.group_id, Access::Editor)
}
