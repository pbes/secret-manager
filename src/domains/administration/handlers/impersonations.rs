use laravel::auth::Auth;
use laravel::prelude::*;

use crate::domains::administration::actions::{start_impersonation, stop_impersonation};
use crate::domains::directory::home;
use crate::domains::identity::User;

pub async fn store(
    auth: Auth<User>,
    session: Session,
    Authenticated(admin): Authenticated<User>,
    user: User,
) -> laravel::Result<Redirect> {
    start_impersonation::execute(&auth, &session, &admin, &user).await?;

    Ok(redirect!(home::index))
}

pub async fn destroy(
    auth: Auth<User>,
    session: Session,
    Authenticated(user): Authenticated<User>,
) -> laravel::Result<Redirect> {
    stop_impersonation::execute(&auth, &session, &user).await?;

    Ok(redirect!(home::index))
}
