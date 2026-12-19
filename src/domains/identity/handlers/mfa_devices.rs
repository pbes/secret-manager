use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::validation::invalid;

use super::profile;
use crate::config::Security;
use crate::domains::identity::actions::add_mfa_device::{self, NewMfaDevice};
use crate::domains::identity::actions::remove_mfa_device;
use crate::domains::identity::{MfaDevice, User, totp};

const ENROLLMENT_KEY: &str = "mfa_enrollment_secret";

#[laravel::input]
#[validate(authenticated)]
pub struct NewDeviceForm {
    #[validate(required, max_length(100))]
    name: String,
    #[validate(required, digits(6), label = "authentication code")]
    code: String,
}

pub async fn create(Authenticated(user): Authenticated<User>, session: Session) -> laravel::Result<Page> {
    let secret = session.get::<String>(ENROLLMENT_KEY).unwrap_or_else(totp::new_secret);
    session.put(ENROLLMENT_KEY, &secret);
    let provisioning = totp::provisioning(&secret, &user.email)?;
    let required = laravel::config().section::<Security>().mfa_required && !user.has_mfa().await?;

    Ok(inertia::render("identity/MfaDeviceCreate", props! { provisioning, required }))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(form): Valid<NewDeviceForm>,
) -> laravel::Result<Redirect> {
    let secret = session.get::<String>(ENROLLMENT_KEY).or_abort(StatusCode::CONFLICT)?;
    let Some(verified_step) = totp::matching_step(&secret, &form.code) else {
        invalid!(code => "That code doesn't match. Check your authenticator's clock and try again.");
    };
    let device = NewMfaDevice { name: form.name, secret, verified_step };
    if let Some(codes) = add_mfa_device::execute(&user, &device).await? {
        inertia::flash("recoveryCodes", &codes)?;
    }
    session.forget(ENROLLMENT_KEY);
    inertia::flash("toast", "Authenticator added.")?;

    Ok(redirect!(profile::edit))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, device: MfaDevice) -> laravel::Result<Redirect> {
    remove_mfa_device::execute(&user, device).await?;
    inertia::flash("toast", "Authenticator removed.")?;

    Ok(Redirect::back())
}
