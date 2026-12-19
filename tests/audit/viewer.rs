use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

#[laravel::test]
async fn admins_browse_and_export_the_business_log(app: Application) {
    let admin = support::admin().await;
    app.post("/logout").acting_as(&admin).await;

    app.get("/admin/business-log").acting_as(&admin).await.assert_inertia().component("audit/Index");
    let export = app.get("/admin/business-log/export?action=auth.logout").acting_as(&admin).await;

    export.assert_ok().assert_see("auth.logout");
    support::assert_logged(action::AUDIT_EXPORTED).await;
}

#[laravel::test]
async fn regular_users_cannot_see_the_business_log(app: Application) {
    let user = support::user().await;

    app.get("/admin/business-log").acting_as(&user).await.assert_forbidden();
}

#[laravel::test]
async fn admins_verify_the_chain_from_the_ui(app: Application) {
    let admin = support::admin().await;

    app.post("/admin/business-log/verification")
        .acting_as(&admin)
        .follow_redirects()
        .await
        .assert_inertia()
        .has_flash("chainReport");
    support::assert_logged(action::AUDIT_CHAIN_VERIFIED).await;
}
