use laravel::testing::prelude::*;

#[path = "../support/mod.rs"]
mod support;

#[laravel::test]
async fn anyone_can_read_the_one_pager(app: Application) {
    app.get("/one-pager").await.assert_inertia().component("marketing/OnePager");
}

#[laravel::test]
async fn signed_in_users_can_read_it_too(app: Application) {
    let user = support::user().await;

    app.get("/one-pager").acting_as(&user).await.assert_inertia().component("marketing/OnePager");
}
