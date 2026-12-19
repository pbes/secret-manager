use laravel::mail::{self, Message};
use laravel::testing::prelude::*;

use crate::support::{self, PASSWORD};
use app::domains::audit::action;

#[laravel::test]
async fn forgotten_passwords_are_reset_by_email(app: Application) {
    let mail = mail::fake();
    let user = support::user().await;

    app.post("/forgot-password").form([("email", user.email.as_str())]).await.assert_redirect();

    mail.assert_sent_to::<Message>(&user);
}

#[laravel::test]
async fn unknown_emails_get_the_same_answer(app: Application) {
    let mail = mail::fake();

    app.post("/forgot-password")
        .form([("email", "nobody@example.com")])
        .await
        .assert_redirect()
        .assert_valid(&["email"]);

    mail.assert_nothing_sent();
}

#[laravel::test]
async fn users_change_their_password_with_the_current_one(app: Application) {
    let user = support::user().await;
    let new_password = "another long passphrase";

    let response = app
        .put("/profile/password")
        .acting_as(&user)
        .form([("current_password", PASSWORD), ("password", new_password), ("password_confirmation", new_password)])
        .await;

    response.assert_redirect().assert_valid(&["current_password", "password"]);
    support::assert_logged(action::AUTH_PASSWORD_CHANGED).await;
}

#[laravel::test]
async fn a_wrong_current_password_is_rejected(app: Application) {
    let user = support::user().await;
    let new_password = "another long passphrase";

    let response = app
        .put("/profile/password")
        .acting_as(&user)
        .form([
            ("current_password", "not my password"),
            ("password", new_password),
            ("password_confirmation", new_password),
        ])
        .await;

    response.assert_invalid(&["current_password"]);
}
