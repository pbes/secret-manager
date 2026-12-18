use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia;
use laravel::prelude::*;

use crate::domains::identity::User;
use crate::domains::identity::actions::change_password;

#[laravel::input]
#[validate(authenticated)]
pub struct PasswordForm {
    #[validate(required, current_password)]
    current_password: Password,
    #[validate(required, password, confirmed)]
    password: Password,
}

pub async fn update(
    auth: Auth<User>,
    Authenticated(user): Authenticated<User>,
    Valid(form): Valid<PasswordForm>,
) -> laravel::Result<Redirect> {
    change_password::execute(&auth, &user, &form.password).await?;
    inertia::flash("toast", "Password changed. Your other sessions were signed out.")?;

    Ok(Redirect::back())
}
