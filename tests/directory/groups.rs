use app::domains::directory::{Group, Membership, MembershipRole};
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn the_home_page_lists_visible_root_groups(app: Application) {
    let user = support::user().await;
    support::group(None, false).await;
    support::group(None, true).await;

    let page = app.get("/").acting_as(&user).await.assert_inertia();

    page.component("directory/Home").has_count("roots", 1);
}

#[laravel::test]
async fn every_page_shares_the_visible_group_tree_depth_first(app: Application) {
    let user = support::user().await;
    let root = support::group(None, false).await;
    let child = support::group(Some(&root), false).await;
    support::group(Some(&root), true).await;

    let page = app.get("/").acting_as(&user).await.assert_inertia();

    page.has_count("nav_groups", 2)
        .equals("nav_groups.0.id", root.id.to_string())
        .equals("nav_groups.1.id", child.id.to_string())
        .equals("nav_groups.1.depth", 1);
}

#[laravel::test]
async fn the_home_page_lists_secrets_the_user_recently_copied_or_revealed(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;
    let (first, second) = (support::secret(&group, "first", "a").await, support::secret(&group, "second", "b").await);
    app.post(format!("/secrets/{}/reveals", first.id)).acting_as(&user).await.assert_ok();
    app.post(format!("/secrets/{}/copies", second.id)).acting_as(&user).await.assert_ok();

    let page = app.get("/").acting_as(&user).await.assert_inertia();

    page.has_count("recent", 2)
        .equals("recent.0.secret.id", second.id.to_string())
        .equals("recent.1.secret.id", first.id.to_string())
        .missing("recent.0.secret.value");
}

#[laravel::test]
async fn recently_used_secrets_drop_out_once_access_is_lost(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;
    let secret = support::secret(&group, "db", "a").await;
    app.post(format!("/secrets/{}/copies", secret.id)).acting_as(&user).await.assert_ok();
    Membership::query().filter(Membership::user_id.eq(user.id)).delete().await.unwrap();

    app.get("/").acting_as(&user).await.assert_inertia().has_count("recent", 0);
}

#[laravel::test]
async fn non_members_get_a_404_for_hidden_groups(app: Application) {
    let user = support::user().await;
    let hidden = support::group(None, true).await;

    app.get(format!("/groups/{}", hidden.id)).acting_as(&user).await.assert_not_found();
}

#[laravel::test]
async fn only_admins_create_root_groups(app: Application) {
    let user = support::user().await;
    let admin = support::admin().await;

    app.post("/groups").acting_as(&user).form([("name", "Root")]).await.assert_forbidden();
    app.post("/groups").acting_as(&admin).form([("name", "Root")]).await.assert_redirect();
    support::assert_logged(action::GROUP_CREATED).await;
}

#[laravel::test]
async fn editors_create_subgroups_but_viewers_cannot(app: Application) {
    let (editor, viewer) = (support::user().await, support::user().await);
    let parent = support::group(None, false).await;
    support::member(&parent, &editor, MembershipRole::Editor).await;
    support::member(&parent, &viewer, MembershipRole::Viewer).await;
    let parent_id = parent.id.to_string();

    let form = [("name", "Child"), ("parent_id", parent_id.as_str())];
    app.post("/groups").acting_as(&viewer).form(form).await.assert_forbidden();
    app.post("/groups").acting_as(&editor).form(form).await.assert_redirect();
}

#[laravel::test]
async fn sibling_names_must_be_unique(app: Application) {
    let admin = support::admin().await;
    app.post("/groups").acting_as(&admin).form([("name", "Shared")]).await;

    app.post("/groups").acting_as(&admin).form([("name", "shared")]).await.assert_invalid(&["name"]);
}

#[laravel::test]
async fn only_empty_groups_can_be_deleted(app: Application) {
    let admin = support::admin().await;
    let parent = support::group(None, false).await;
    support::group(Some(&parent), false).await;

    app.delete(format!("/groups/{}", parent.id)).acting_as(&admin).await.assert_invalid(&["group"]);
    let fresh = Group::find(parent.id).await.unwrap().unwrap();
    assert!(!fresh.is_deleted());
}

#[laravel::test]
async fn a_group_cannot_move_into_its_own_subtree(app: Application) {
    let admin = support::admin().await;
    let parent = support::group(None, false).await;
    let child = support::group(Some(&parent), false).await;
    let child_id = child.id.to_string();

    let response = app
        .put(format!("/groups/{}/parent", parent.id))
        .acting_as(&admin)
        .form([("parent_id", child_id.as_str())])
        .await;

    response.assert_invalid(&["parent_id"]);
}

#[laravel::test]
async fn editors_get_the_edit_page_but_viewers_do_not(app: Application) {
    let (editor, viewer) = (support::user().await, support::user().await);
    let group = support::group(None, false).await;
    support::member(&group, &editor, MembershipRole::Editor).await;
    support::member(&group, &viewer, MembershipRole::Viewer).await;
    let url = format!("/groups/{}/edit", group.id);

    app.get(&url).acting_as(&editor).await.assert_inertia().component("directory/GroupEdit");
    app.get(&url).acting_as(&viewer).await.assert_forbidden();
}

#[laravel::test]
async fn saving_a_group_returns_to_its_page(app: Application) {
    let admin = support::admin().await;
    let group = support::group(None, false).await;

    app.put(format!("/groups/{}", group.id))
        .acting_as(&admin)
        .form([("name", "Renamed")])
        .await
        .assert_redirect_to(format!("/groups/{}", group.id));
}
