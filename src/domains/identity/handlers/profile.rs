use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::config::Security;
use crate::domains::identity::actions::update_profile;
use crate::domains::identity::{MfaDevice, RecoveryCode, User};

#[laravel::input]
#[validate(authenticated)]
pub struct ProfileForm {
    #[validate(required, max_length(255))]
    name: String,
}

pub async fn edit(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let devices =
        MfaDevice::query().filter(MfaDevice::user_id.eq(user.id)).order_by(MfaDevice::created_at).get().await?;
    let unused = RecoveryCode::user_id.eq(user.id) & RecoveryCode::used_at.is_null();
    let recovery_codes_left = RecoveryCode::query().filter(unused).count().await?;
    let mfa_required = laravel::config().section::<Security>().mfa_required;

    Ok(inertia::render("identity/Profile", props! { user, devices, recovery_codes_left, mfa_required }))
}

pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    Valid(form): Valid<ProfileForm>,
) -> laravel::Result<Redirect> {
    update_profile::execute(&mut user, &form.name).await?;
    inertia::flash("toast", "Profile updated.")?;

    Ok(Redirect::back())
}
