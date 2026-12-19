use app::domains::identity::User;
use laravel::testing::prelude::*;

use crate::support::{self, PASSWORD};
use app::domains::audit::action;

#[laravel::test]
async fn the_login_page_renders(app: Application) {
    app.get("/login").await.assert_ok().assert_inertia().component("identity/Login");
}

#[laravel::test]
async fn pages_share_the_cargo_package_version(app: Application) {
    app.get("/login").await.assert_inertia().equals("app_version", env!("CARGO_PKG_VERSION"));
}

#[laravel::test]
async fn users_without_mfa_sign_in_with_email_and_password(app: Application) {
    let user = support::user().await;

    let response = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;

    response.assert_redirect_to("/").assert_authenticated_as(&user);
    assert_eq!(support::assert_logged(action::AUTH_LOGIN).await.actor_id, support::log_id(&user));
}

#[laravel::test]
async fn wrong_passwords_are_rejected_and_logged(app: Application) {
    let user = support::user().await;

    let response = app.post("/login").form([("email", user.email.as_str()), ("password", "wrong password!")]).await;

    response.assert_invalid(&["email"]).assert_guest();
    support::assert_logged(action::AUTH_LOGIN_FAILED).await;
}

#[laravel::test]
async fn deactivated_users_cannot_sign_in(app: Application) {
    let user = User::factory().deactivated().create().await.unwrap();

    let response = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;

    response.assert_invalid(&["email"]).assert_guest();
}

#[laravel::test]
async fn the_sixth_attempt_within_fifteen_minutes_is_locked_out(app: Application) {
    let user = support::user().await;
    for _ in 0..5 {
        app.post("/login").form([("email", user.email.as_str()), ("password", "wrong password!")]).await;
    }

    let response = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;

    response.assert_invalid(&["email"]).assert_guest();
    support::assert_logged(action::AUTH_LOCKOUT).await;
}

#[laravel::test]
async fn signing_out_ends_the_session(app: Application) {
    let user = support::user().await;

    app.post("/logout").acting_as(&user).await.assert_redirect_to("/login").assert_guest();
    support::assert_logged(action::AUTH_LOGOUT).await;
}
