use app::domains::directory::MembershipRole;
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn viewers_reveal_values_and_each_reveal_is_logged(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;
    let secret = support::secret(&group, "Database", "  p4ss word\n").await;

    let response = app.post(format!("/secrets/{}/reveals", secret.id)).acting_as(&user).await;

    response.assert_ok().assert_json(json!({ "value": "  p4ss word\n" }));
    let entry = support::assert_logged(action::SECRET_REVEALED).await;
    assert_eq!(entry.actor_id, support::log_id(&user));
}

#[laravel::test]
async fn copying_is_logged_separately(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;
    let secret = support::secret(&group, "Token", "abc").await;

    app.post(format!("/secrets/{}/copies", secret.id)).acting_as(&user).await.assert_ok();

    support::assert_logged(action::SECRET_COPIED).await;
    assert!(support::last_log(action::SECRET_REVEALED).await.is_none());
}

#[laravel::test]
async fn non_members_see_public_data_but_cannot_reveal(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    let secret = support::secret(&group, "Database", "hidden value").await;

    let page = app.get(format!("/s/{}", secret.id)).acting_as(&user).await.assert_inertia();
    page.component("secrets/Show").equals("can.reveal", false).missing("secret.value");
    app.post(format!("/secrets/{}/reveals", secret.id)).acting_as(&user).await.assert_forbidden();
}

#[laravel::test]
async fn secrets_in_hidden_groups_are_not_found_for_outsiders(app: Application) {
    let user = support::user().await;
    let group = support::group(None, true).await;
    let secret = support::secret(&group, "Payroll", "x").await;

    app.get(format!("/s/{}", secret.id)).acting_as(&user).await.assert_not_found();
    app.post(format!("/secrets/{}/reveals", secret.id)).acting_as(&user).await.assert_not_found();
}

#[laravel::test]
async fn admins_reveal_anything_and_it_is_logged(app: Application) {
    let admin = support::admin().await;
    let group = support::group(None, true).await;
    let secret = support::secret(&group, "Payroll", "x").await;

    app.post(format!("/secrets/{}/reveals", secret.id)).acting_as(&admin).await.assert_ok();

    assert_eq!(support::assert_logged(action::SECRET_REVEALED).await.actor_id, support::log_id(&admin));
}
