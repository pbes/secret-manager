use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn admins_impersonate_users_and_switch_back(app: Application) {
    let admin = support::admin().await;
    let user = support::user().await;

    let start = app.post(format!("/admin/users/{}/impersonation", user.id)).acting_as(&admin).await;
    start.assert_redirect_to("/").assert_authenticated_as(&user);
    let stop = app.delete("/impersonation").with_cookies_from(&start).await;

    stop.assert_redirect_to("/").assert_authenticated_as(&admin);
    support::assert_logged(action::USER_IMPERSONATION_STARTED).await;
    let stopped = support::assert_logged(action::USER_IMPERSONATION_STOPPED).await;
    assert_eq!(stopped.actor_id, support::log_id(&admin));
    assert_eq!(stopped.impersonated_user_id, support::log_id(&user));
}

#[laravel::test]
async fn admins_cannot_impersonate_other_admins(app: Application) {
    let admin = support::admin().await;
    let other = support::admin().await;

    app.post(format!("/admin/users/{}/impersonation", other.id)).acting_as(&admin).await.assert_forbidden();
}

#[laravel::test]
async fn impersonators_cannot_change_the_users_password(app: Application) {
    let admin = support::admin().await;
    let user = support::user().await;
    let start = app.post(format!("/admin/users/{}/impersonation", user.id)).acting_as(&admin).await;
    let password = "a brand new passphrase";

    let response = app
        .put("/profile/password")
        .with_cookies_from(&start)
        .form([("current_password", support::PASSWORD), ("password", password), ("password_confirmation", password)])
        .await;

    response.assert_forbidden();
}

#[laravel::test]
async fn actions_while_impersonating_record_the_real_actor(app: Application) {
    let admin = support::admin().await;
    let user = support::user().await;
    let start = app.post(format!("/admin/users/{}/impersonation", user.id)).acting_as(&admin).await;

    app.put("/profile").with_cookies_from(&start).form([("name", "Renamed")]).await.assert_redirect();

    let entry = support::assert_logged(action::PROFILE_UPDATED).await;
    assert_eq!(entry.actor_id, support::log_id(&admin));
    assert_eq!(entry.impersonated_user_id, support::log_id(&user));
}
