use laravel::inertia::{self, Page};
use laravel::prelude::*;
use laravel::str::Uuid;
use laravel::time::civil;

use super::permalinks;
use crate::domains::directory::{Access, AccessMap, Crumb, Group, breadcrumbs, groups};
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
    #[validate(date)]
    expires_on: Option<civil::Date>,
    #[validate(required, max_length(65536))]
    value: String,
}

impl NewSecretForm {
    fn into_input(self, group_id: Uuid) -> NewSecret {
        NewSecret {
            group_id,
            name: self.name,
            description: self.description,
            public_value: self.public_value,
            slug: self.slug,
            expires_on: self.expires_on,
            value: self.value,
        }
    }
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
    #[validate(date)]
    expires_on: Option<civil::Date>,
    #[validate(max_length(65536))]
    value: Option<String>,
}

impl From<SecretForm> for SecretChanges {
    fn from(form: SecretForm) -> Self {
        Self {
            name: form.name,
            description: form.description,
            public_value: form.public_value,
            slug: form.slug,
            expires_on: form.expires_on,
            value: form.value,
        }
    }
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    group: Group,
    Valid(form): Valid<NewSecretForm>,
) -> laravel::Result<Redirect> {
    laravel::abort_if(group.is_deleted(), StatusCode::NOT_FOUND)?;
    AccessMap::for_user(&user).await?.authorize(group.id, Access::Editor)?;
    let input = form.into_input(group.id);
    let secret = create_secret::execute(&user, &input).await?;
    inertia::flash("toast", "Secret created.")?;

    Ok(redirect!(permalinks::show, secret.key()))
}

#[derive(serde::Serialize)]
struct SecretEditPage {
    secret: Secret,
    breadcrumbs: Vec<Crumb>,
}

pub async fn edit(Authenticated(user): Authenticated<User>, secret: Secret) -> laravel::Result<Page> {
    authorize_edit(&user, &secret).await?;
    let access = AccessMap::for_user(&user).await?;
    let page = SecretEditPage { breadcrumbs: breadcrumbs(&access, secret.group_id), secret };

    Ok(inertia::render("secrets/Edit", page))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut secret: Secret,
    Valid(form): Valid<SecretForm>,
) -> laravel::Result<Redirect> {
    authorize_edit(&user, &secret).await?;
    let changes = SecretChanges::from(form);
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
    laravel::abort_if(secret.is_deleted(), StatusCode::NOT_FOUND)?;

    AccessMap::for_user(user).await?.authorize(secret.group_id, Access::Editor)
}
