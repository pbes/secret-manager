use app::domains::identity::RecoveryCode;
use laravel::model::create;
use laravel::testing::prelude::*;

use crate::support::{self, PASSWORD};
use app::domains::audit::action;

#[laravel::test]
async fn users_with_an_authenticator_must_pass_the_challenge(app: Application) {
    let user = support::user().await;
    let seed = support::add_device(&user).await;

    let login = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;
    login.assert_redirect_to("/two-factor-challenge").assert_guest();
    let code = support::totp(&seed);
    let challenge = app.post("/two-factor-challenge").with_cookies_from(&login).form([("code", code.as_str())]).await;

    challenge.assert_redirect_to("/").assert_authenticated_as(&user);
}

#[laravel::test]
async fn a_code_cannot_be_used_twice(app: Application) {
    let user = support::user().await;
    let seed = support::add_device(&user).await;
    let code = support::totp(&seed);
    let first = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;
    app.post("/two-factor-challenge").with_cookies_from(&first).form([("code", code.as_str())]).await;

    let second = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;
    let replay = app.post("/two-factor-challenge").with_cookies_from(&second).form([("code", code.as_str())]).await;

    replay.assert_invalid(&["code"]).assert_guest();
    support::assert_logged(action::AUTH_MFA_FAILED).await;
}

#[laravel::test]
async fn the_challenge_page_needs_a_pending_login(app: Application) {
    app.get("/two-factor-challenge").await.assert_redirect_to("/login");
}

#[laravel::test]
async fn a_recovery_code_works_exactly_once(app: Application) {
    let user = support::user().await;
    support::add_device(&user).await;
    let code_hash = app::shared::tokens::sha256_hex("abcde-12345");
    create!(RecoveryCode { user_id: user.id, code_hash: code_hash }).await.unwrap();

    let first = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;
    let accepted =
        app.post("/two-factor-challenge").with_cookies_from(&first).form([("recovery_code", "ABCDE-12345")]).await;
    accepted.assert_authenticated_as(&user);
    let second = app.post("/login").form([("email", user.email.as_str()), ("password", PASSWORD)]).await;
    let reused =
        app.post("/two-factor-challenge").with_cookies_from(&second).form([("recovery_code", "abcde-12345")]).await;

    reused.assert_invalid(&["code"]).assert_guest();
    support::assert_logged(action::MFA_RECOVERY_CODE_USED).await;
}
