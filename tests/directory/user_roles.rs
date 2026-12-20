use app::domains::directory::{Membership, MembershipRole};
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn users_see_their_own_roles_without_management_options(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;

    let page = app.get(format!("/users/{}/memberships", user.id)).acting_as(&user).await.assert_inertia();

    page.component("directory/UserRoles")
        .has_count("memberships", 1)
        .equals("memberships.0.role", "viewer")
        .equals("can_manage", false)
        .equals("group_options", serde_json::Value::Null);
}

#[laravel::test]
async fn users_cannot_see_someone_elses_roles(app: Application) {
    let (user, other) = (support::user().await, support::user().await);

    app.get(format!("/users/{}/memberships", other.id)).acting_as(&user).await.assert_forbidden();
}

#[laravel::test]
async fn admins_see_anyones_roles_and_the_groups_left_to_assign(app: Application) {
    let (admin, user) = (support::admin().await, support::user().await);
    let (assigned, free) = (support::group(None, false).await, support::group(None, true).await);
    support::member(&assigned, &user, MembershipRole::Editor).await;

    let page = app.get(format!("/users/{}/memberships", user.id)).acting_as(&admin).await.assert_inertia();

    page.has_count("memberships", 1)
        .equals("can_manage", true)
        .has_count("group_options", 1)
        .equals("group_options.0.id", free.id.to_string());
}

#[laravel::test]
async fn admins_assign_a_role_from_the_users_page(app: Application) {
    let (admin, user) = (support::admin().await, support::user().await);
    let group = support::group(None, false).await;
    let group_id = group.id.to_string();

    app.post(format!("/admin/users/{}/memberships", user.id))
        .acting_as(&admin)
        .form([("group_id", group_id.as_str()), ("role", "editor")])
        .await
        .assert_redirect();

    let membership = Membership::first_where(Membership::user_id.eq(user.id)).await.unwrap().unwrap();
    assert_eq!(membership.role, MembershipRole::Editor);
    support::assert_logged(action::MEMBERSHIP_ADDED).await;
}

#[laravel::test]
async fn non_admins_cannot_assign_roles_even_to_themselves(app: Application) {
    let user = support::user().await;
    let group = support::group(None, false).await;
    let group_id = group.id.to_string();

    app.post(format!("/admin/users/{}/memberships", user.id))
        .acting_as(&user)
        .form([("group_id", group_id.as_str()), ("role", "editor")])
        .await
        .assert_forbidden();
}

#[laravel::test]
async fn admins_revoke_a_role_and_it_is_logged(app: Application) {
    let (admin, user) = (support::admin().await, support::user().await);
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;
    let membership = Membership::first_where(Membership::user_id.eq(user.id)).await.unwrap().unwrap();

    app.delete(format!("/admin/users/{}/memberships/{}", user.id, membership.id))
        .acting_as(&admin)
        .await
        .assert_redirect();

    assert!(Membership::find(membership.id).await.unwrap().is_none());
    support::assert_logged(action::MEMBERSHIP_REMOVED).await;
}

#[laravel::test]
async fn a_membership_is_revoked_only_through_its_own_user(app: Application) {
    let (admin, user, other) = (support::admin().await, support::user().await, support::user().await);
    let group = support::group(None, false).await;
    support::member(&group, &user, MembershipRole::Viewer).await;
    let membership = Membership::first_where(Membership::user_id.eq(user.id)).await.unwrap().unwrap();

    app.delete(format!("/admin/users/{}/memberships/{}", other.id, membership.id))
        .acting_as(&admin)
        .await
        .assert_not_found();
}
