use app::domains::directory::{Membership, MembershipRole};
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn admins_add_members_to_a_group(app: Application) {
    let (admin, user) = (support::admin().await, support::user().await);
    let group = support::group(None, false).await;
    let user_id = user.id.to_string();

    let response = app
        .post(format!("/admin/groups/{}/members", group.id))
        .acting_as(&admin)
        .form([("user_id", user_id.as_str()), ("role", "editor")])
        .await;

    response.assert_redirect();
    let membership = Membership::first_where(Membership::user_id.eq(user.id)).await.unwrap().unwrap();
    assert_eq!(membership.role, MembershipRole::Editor);
    support::assert_logged(action::MEMBERSHIP_ADDED).await;
}

#[laravel::test]
async fn editors_cannot_manage_members(app: Application) {
    let (editor, other) = (support::user().await, support::user().await);
    let group = support::group(None, false).await;
    support::member(&group, &editor, MembershipRole::Editor).await;
    let other_id = other.id.to_string();

    let response = app
        .post(format!("/admin/groups/{}/members", group.id))
        .acting_as(&editor)
        .form([("user_id", other_id.as_str()), ("role", "viewer")])
        .await;

    response.assert_forbidden();
}
