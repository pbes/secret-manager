use app::domains::directory::Group;
use app::domains::secrets::Secret;
use laravel::model::update;
use laravel::testing::prelude::*;

use crate::support;

#[laravel::test]
async fn admins_restore_trashed_secrets(app: Application) {
    let admin = support::admin().await;
    let group = support::group(None, false).await;
    let mut secret = support::secret(&group, "Database", "x").await;
    update!(secret { deleted_at: laravel::now() }).await.unwrap();

    app.get("/admin/trash")
        .acting_as(&admin)
        .await
        .assert_inertia()
        .component("administration/Trash")
        .has_count("secrets", 1);
    app.post(format!("/admin/trash/secrets/{}/restoration", secret.id)).acting_as(&admin).await.assert_redirect();

    assert!(!Secret::find(secret.id).await.unwrap().unwrap().is_deleted());
}

#[laravel::test]
async fn the_purge_removes_only_old_trash(_app: Application) {
    let group = support::group(None, false).await;
    let mut old = support::secret(&group, "Old", "x").await;
    let mut recent = support::secret(&group, "Recent", "y").await;
    update!(old { deleted_at: laravel::now() - (31 * 24).hours() }).await.unwrap();
    update!(recent { deleted_at: laravel::now() }).await.unwrap();

    app::domains::administration::purge_trash::execute().await.unwrap();

    assert!(Secret::find(old.id).await.unwrap().is_none());
    assert!(Secret::find(recent.id).await.unwrap().is_some());
    assert!(Group::find(group.id).await.unwrap().is_some());
}
