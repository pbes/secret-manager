use app::domains::identity::{Role, User};
use laravel::mail::{self, Message};
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn regular_users_cannot_open_the_admin_area(app: Application) {
    let user = support::user().await;

    app.get("/admin/users").acting_as(&user).await.assert_forbidden();
}

#[laravel::test]
async fn admins_invite_users_by_email(app: Application) {
    let mail = mail::fake();
    let admin = support::admin().await;

    let form = [("name", "New Person"), ("email", "New@Example.com"), ("role", "user"), ("language", "en")];
    app.post("/admin/users").acting_as(&admin).form(form).await.assert_redirect();

    let invited = User::first_where(User::email.eq("new@example.com")).await.unwrap().unwrap();
    assert!(invited.password.is_none());
    mail.assert_sent_to::<Message>("new@example.com");
    support::assert_logged(action::USER_INVITED).await;
}

#[laravel::test]
async fn admins_cannot_demote_themselves(app: Application) {
    let admin = support::admin().await;
    let form = [("name", admin.name.as_str()), ("email", admin.email.as_str()), ("role", "user")];

    app.put(format!("/admin/users/{}", admin.id)).acting_as(&admin).form(form).await.assert_invalid(&["role"]);
    assert_eq!(admin.fresh().await.unwrap().unwrap().role, Role::Admin);
}

#[laravel::test]
async fn deactivation_signs_the_user_out_and_blocks_access(app: Application) {
    let admin = support::admin().await;
    let user = support::user().await;
    let login = app.post("/login").form([("email", user.email.as_str()), ("password", support::PASSWORD)]).await;

    app.post(format!("/admin/users/{}/deactivation", user.id)).acting_as(&admin).await.assert_redirect();

    assert!(!user.fresh().await.unwrap().unwrap().is_active());
    app.get("/").with_cookies_from(&login).await.assert_redirect_to("/login");
}

#[laravel::test]
async fn admins_cannot_deactivate_themselves(app: Application) {
    let admin = support::admin().await;

    app.post(format!("/admin/users/{}/deactivation", admin.id)).acting_as(&admin).await.assert_invalid(&["user"]);
}

#[laravel::test]
async fn resetting_mfa_removes_devices_and_emails_the_user(app: Application) {
    let mail = mail::fake();
    let admin = support::admin().await;
    let user = support::user().await;
    support::add_device(&user).await;

    app.post(format!("/admin/users/{}/mfa-reset", user.id)).acting_as(&admin).await.assert_redirect();

    assert!(!user.has_mfa().await.unwrap());
    mail.assert_sent_to::<Message>(&user);
}
