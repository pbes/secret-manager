use app::domains::identity::MfaDevice;
use laravel::testing::prelude::*;

use crate::support;

fn mfa_required() -> Application {
    app::testing::configure().with_env("MFA_REQUIRED", "true").create()
}

#[laravel::test(app = mfa_required)]
async fn without_an_authenticator_users_are_sent_to_enrolment(app: Application) {
    let user = support::admin().await;

    app.get("/").acting_as(&user).await.assert_redirect_to("/profile/mfa-devices/create");
    app.get("/profile/mfa-devices/create").acting_as(&user).await.assert_ok();
}

#[laravel::test(app = mfa_required)]
async fn enrolling_the_first_device_issues_recovery_codes(app: Application) {
    let user = support::user().await;
    let seed = app::domains::identity::new_totp_secret();
    let code = support::totp(&seed);

    let response = app
        .post("/profile/mfa-devices")
        .acting_as(&user)
        .with_session(json!({ "mfa_enrollment_secret": seed }))
        .form([("name", "Work phone"), ("code", code.as_str())])
        .await;

    response.assert_redirect_to("/profile");
    assert!(user.has_mfa().await.unwrap());
    app.get("/").acting_as(&user).await.assert_ok();
}

#[laravel::test(app = mfa_required)]
async fn a_wrong_code_does_not_enrol(app: Application) {
    let user = support::user().await;
    let seed = app::domains::identity::new_totp_secret();

    let response = app
        .post("/profile/mfa-devices")
        .acting_as(&user)
        .with_session(json!({ "mfa_enrollment_secret": seed }))
        .form([("name", "Phone"), ("code", "000000")])
        .await;

    response.assert_invalid(&["code"]);
}

#[laravel::test(app = mfa_required)]
async fn the_last_device_cannot_be_removed_while_mfa_is_required(app: Application) {
    let user = support::user().await;
    support::add_device(&user).await;
    let device = MfaDevice::first_where(MfaDevice::user_id.eq(user.id)).await.unwrap().unwrap();

    app.delete(format!("/profile/mfa-devices/{}", device.id)).acting_as(&user).await.assert_invalid(&["device"]);
    assert!(user.has_mfa().await.unwrap());
}
