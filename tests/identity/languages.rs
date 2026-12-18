use laravel::model::update;
use laravel::testing::prelude::*;

use crate::support;

#[laravel::test]
async fn a_newer_browser_choice_updates_the_profile(app: Application) {
    let user = support::user().await;
    let chosen_at = laravel::now().timestamp().to_string();

    let response = app
        .put("/profile/language")
        .acting_as(&user)
        .form([("language", "en"), ("chosen_at", chosen_at.as_str())])
        .await;

    response.assert_redirect();
    let user = user.fresh().await.unwrap().unwrap();
    assert!(user.language_changed_at.is_some());
}

#[laravel::test]
async fn an_older_browser_choice_keeps_the_profile_language(app: Application) {
    let mut user = support::user().await;
    update!(user { language_changed_at: laravel::now() }).await.unwrap();
    let older = (laravel::now() - 1.hours()).timestamp().to_string();

    app.put("/profile/language").acting_as(&user).form([("language", "en"), ("chosen_at", older.as_str())]).await;

    let fresh = user.fresh().await.unwrap().unwrap();
    let seconds =
        |user: &app::domains::identity::User| user.language_changed_at.map(laravel::time::Timestamp::as_second);
    assert_eq!(seconds(&fresh), seconds(&user));
}

#[laravel::test]
async fn unavailable_languages_are_rejected(app: Application) {
    let user = support::user().await;
    let now = laravel::now().timestamp().to_string();

    let response =
        app.put("/profile/language").acting_as(&user).form([("language", "xx"), ("chosen_at", now.as_str())]).await;

    response.assert_invalid(&["language"]);
}
