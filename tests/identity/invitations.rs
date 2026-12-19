use app::domains::audit::action;
use app::domains::identity::{Invitation, User};
use laravel::model::create;
use laravel::testing::prelude::*;

const TOKEN: &str = "an-invitation-token";

async fn invite(hours_left: i64) -> User {
    let user = User::factory().invited().create().await.unwrap();
    let token_hash = app::shared::tokens::sha256_hex(TOKEN);
    let expires_at = laravel::now() + hours_left.hours();
    create!(Invitation { user_id: user.id, token_hash: token_hash, expires_at: expires_at }).await.unwrap();
    user
}

#[laravel::test]
async fn an_invited_user_sets_a_password_and_is_signed_in(app: Application) {
    let user = invite(72).await;
    let password = "a long enough passphrase";

    app.get(format!("/invitations/{TOKEN}")).await.assert_inertia().component("identity/AcceptInvitation");
    let response = app
        .post(format!("/invitations/{TOKEN}"))
        .form([("password", password), ("password_confirmation", password)])
        .await;

    response.assert_redirect_to("/").assert_authenticated_as(&user);
    crate::support::assert_logged(action::USER_INVITATION_ACCEPTED).await;
}

#[laravel::test]
async fn expired_invitations_show_the_expired_page(app: Application) {
    invite(-1).await;

    app.get(format!("/invitations/{TOKEN}")).await.assert_inertia().component("identity/LinkExpired");
}

#[laravel::test]
async fn passwords_shorter_than_twelve_characters_are_rejected(app: Application) {
    invite(72).await;

    let response = app
        .post(format!("/invitations/{TOKEN}"))
        .form([("password", "short pass"), ("password_confirmation", "short pass")])
        .await;

    response.assert_invalid(&["password"]).assert_guest();
}
