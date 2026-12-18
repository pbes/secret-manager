use laravel::inertia;
use laravel::prelude::*;

use super::secrets::authorize_edit;
use crate::domains::identity::User;
use crate::domains::secrets::actions::restore_version;
use crate::domains::secrets::{Secret, SecretVersion};

pub async fn store(
    Authenticated(user): Authenticated<User>,
    secret: Secret,
    version: SecretVersion,
) -> laravel::Result<Redirect> {
    authorize_edit(&user, &secret).await?;
    restore_version::execute(&user, &secret, version).await?;
    inertia::flash("toast", "Version restored as the current value.")?;

    Ok(Redirect::back())
}
