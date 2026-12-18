use laravel::testing::prelude::*;

use crate::support;

#[laravel::test]
async fn sessions_end_after_the_absolute_lifetime(app: Application) {
    let user = support::user().await;
    let thirteen_hours_ago = (laravel::now() - 13.hours()).timestamp().as_second();

    let response = app.get("/").acting_as(&user).with_session(json!({ "auth_started_at": thirteen_hours_ago })).await;

    response.assert_redirect_to("/login").assert_guest();
}

#[laravel::test]
async fn recent_sessions_continue(app: Application) {
    let user = support::user().await;
    let an_hour_ago = (laravel::now() - 1.hours()).timestamp().as_second();

    app.get("/").acting_as(&user).with_session(json!({ "auth_started_at": an_hour_ago })).await.assert_ok();
}
