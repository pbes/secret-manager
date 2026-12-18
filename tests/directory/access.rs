//! Effective permissions over the tree, computed by `AccessMap`.

use app::domains::directory::{Access, AccessMap, MembershipRole};
use laravel::testing::prelude::*;

use crate::support;

#[laravel::test]
async fn a_stronger_role_lower_in_the_tree_applies_only_to_that_subtree(_app: Application) {
    let user = support::user().await;
    let a = support::group(None, false).await;
    let a1 = support::group(Some(&a), false).await;
    let a2 = support::group(Some(&a), false).await;
    support::member(&a, &user, MembershipRole::Viewer).await;
    support::member(&a1, &user, MembershipRole::Editor).await;

    let access = AccessMap::for_user(&user).await.unwrap();

    assert_eq!(access.access(a.id), Some(Access::Viewer));
    assert_eq!(access.access(a1.id), Some(Access::Editor));
    assert_eq!(access.access(a2.id), Some(Access::Viewer));
}

#[laravel::test]
async fn hidden_groups_are_invisible_to_non_members(_app: Application) {
    let user = support::user().await;
    let open = support::group(None, false).await;
    let hidden = support::group(None, true).await;
    let inside_hidden = support::group(Some(&hidden), false).await;

    let access = AccessMap::for_user(&user).await.unwrap();

    assert_eq!(access.access(open.id), Some(Access::Browse));
    assert_eq!(access.access(hidden.id), None);
    assert_eq!(access.access(inside_hidden.id), None);
}

#[laravel::test]
async fn hidden_ancestors_of_a_members_group_appear_as_crumbs(_app: Application) {
    let user = support::user().await;
    let hidden = support::group(None, true).await;
    let child = support::group(Some(&hidden), true).await;
    let sibling = support::group(Some(&hidden), true).await;
    support::member(&child, &user, MembershipRole::Viewer).await;

    let access = AccessMap::for_user(&user).await.unwrap();

    assert_eq!(access.access(hidden.id), Some(Access::Crumb));
    assert_eq!(access.access(child.id), Some(Access::Viewer));
    assert_eq!(access.access(sibling.id), None);
}

#[laravel::test]
async fn admins_can_edit_everything(_app: Application) {
    let admin = support::admin().await;
    let hidden = support::group(None, true).await;

    let access = AccessMap::for_user(&admin).await.unwrap();

    assert_eq!(access.access(hidden.id), Some(Access::Editor));
}
