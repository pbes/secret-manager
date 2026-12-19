use app::domains::directory::MembershipRole;
use app::domains::secrets::{Secret, SecretVersion};
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn editors_create_secrets_reachable_by_slug(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Editor).await;

    let form = [("name", "Stripe"), ("slug", "stripe-live"), ("value", "sk_live_1")];
    app.post(format!("/groups/{}/secrets", group.id))
        .acting_as(&user)
        .form(form)
        .await
        .assert_redirect_to("/s/stripe-live");

    app.get("/s/stripe-live").acting_as(&user).await.assert_ok();
    support::assert_logged(action::SECRET_CREATED).await;
}

#[laravel::test]
async fn viewers_cannot_create_secrets(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;

    let form = [("name", "Stripe"), ("value", "sk_live_1")];
    app.post(format!("/groups/{}/secrets", group.id)).acting_as(&user).form(form).await.assert_forbidden();
}

#[laravel::test]
async fn changing_the_value_adds_a_version(app: Application) {
    let admin = support::admin().await;
    let group = support::group(None, false).await;
    let secret = support::secret(&group, "Database", "first").await;

    let form = [("name", "Database"), ("value", "second")];
    app.put(format!("/secrets/{}", secret.id)).acting_as(&admin).form(form).await.assert_redirect();

    let versions = SecretVersion::query().filter(SecretVersion::secret_id.eq(secret.id)).count().await.unwrap();
    assert_eq!(versions, 2);
}

#[laravel::test]
async fn restoring_a_version_makes_its_value_current(app: Application) {
    let admin = support::admin().await;
    let group = support::group(None, false).await;
    let secret = support::secret(&group, "Database", "original").await;
    app.put(format!("/secrets/{}", secret.id))
        .acting_as(&admin)
        .form([("name", "Database"), ("value", "changed")])
        .await;
    let first = SecretVersion::first_where(SecretVersion::secret_id.eq(secret.id) & SecretVersion::version.eq(1))
        .await
        .unwrap()
        .unwrap();

    app.post(format!("/secrets/{}/versions/{}/restorations", secret.id, first.id))
        .acting_as(&admin)
        .await
        .assert_redirect();

    let response = app.post(format!("/secrets/{}/reveals", secret.id)).acting_as(&admin).await;
    response.assert_json(json!({ "value": "original" }));
}

#[laravel::test]
async fn deleting_moves_the_secret_to_the_trash(app: Application) {
    let admin = support::admin().await;
    let group = support::group(None, false).await;
    let secret = support::secret(&group, "Database", "x").await;

    app.delete(format!("/secrets/{}", secret.id)).acting_as(&admin).await.assert_redirect();

    assert!(Secret::find(secret.id).await.unwrap().unwrap().is_deleted());
    app.get(format!("/s/{}", secret.id)).acting_as(&admin).await.assert_not_found();
}

#[laravel::test]
async fn moving_needs_editor_rights_on_the_target(app: Application) {
    let user = support::user().await;
    let (source, target) = (support::group(None, false).await, support::group(None, false).await);
    support::member(&source, &user, MembershipRole::Editor).await;
    support::member(&target, &user, MembershipRole::Viewer).await;
    let secret = support::secret(&source, "Database", "x").await;
    let target_id = target.id.to_string();

    let response = app
        .put(format!("/secrets/{}/group", secret.id))
        .acting_as(&user)
        .form([("group_id", target_id.as_str())])
        .await;

    response.assert_forbidden();
}

#[laravel::test]
async fn editors_get_the_edit_page_but_viewers_do_not(app: Application) {
    let (editor, viewer) = (support::user().await, support::user().await);
    let group = support::group(None, false).await;
    support::member(&group, &editor, MembershipRole::Editor).await;
    support::member(&group, &viewer, MembershipRole::Viewer).await;
    let secret = support::secret(&group, "Database", "first").await;
    let url = format!("/secrets/{}/edit", secret.id);

    app.get(&url).acting_as(&editor).await.assert_inertia().component("secrets/Edit");
    app.get(&url).acting_as(&viewer).await.assert_forbidden();
}
