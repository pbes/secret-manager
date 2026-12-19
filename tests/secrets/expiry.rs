use app::domains::identity::User;
use app::domains::secrets::{Secret, create_secret, notify_secret_expiry};
use laravel::mail::{self, Message};
use laravel::prelude::*;
use laravel::testing::prelude::*;

use crate::support;
use app::domains::audit::action;

async fn secret_expiring_in(owner: &User, days: i64) -> Secret {
    let group = support::group(None, false).await;
    let input = create_secret::NewSecret {
        group_id: group.id,
        name: "Stripe key".to_owned(),
        description: None,
        public_value: None,
        slug: None,
        expires_on: Some(laravel::time::today().plus(days.days())),
        value: "sk_live".to_owned(),
    };
    create_secret::execute(owner, &input).await.unwrap()
}

#[laravel::test]
async fn owners_are_warned_once_before_a_secret_expires(_app: Application) {
    let mail = mail::fake();
    let owner = support::user().await;
    secret_expiring_in(&owner, 10).await;

    notify_secret_expiry::execute().await.unwrap();
    notify_secret_expiry::execute().await.unwrap();

    mail.assert_sent_to::<Message>(&owner);
    mail.assert_sent_times::<Message>(1);
    support::assert_logged(action::SECRET_EXPIRY_WARNED).await;
}

#[laravel::test]
async fn owners_hear_once_when_a_secret_expires(_app: Application) {
    let mail = mail::fake();
    let owner = support::user().await;
    secret_expiring_in(&owner, 0).await;

    let report = notify_secret_expiry::execute().await.unwrap();
    notify_secret_expiry::execute().await.unwrap();

    assert_eq!((report.warned, report.expired), (0, 1));
    mail.assert_sent_times::<Message>(1);
    support::assert_logged(action::SECRET_EXPIRED).await;
}

#[laravel::test]
async fn distant_expiry_dates_and_deactivated_owners_get_no_email(_app: Application) {
    let mail = mail::fake();
    let deactivated = User::factory().deactivated().create().await.unwrap();
    secret_expiring_in(&support::user().await, 60).await;
    secret_expiring_in(&deactivated, -1).await;

    notify_secret_expiry::execute().await.unwrap();

    mail.assert_nothing_sent();
}

#[laravel::test]
async fn a_new_expiry_date_rearms_the_notices(app: Application) {
    let mail = mail::fake();
    let owner = support::admin().await;
    let secret = secret_expiring_in(&owner, -1).await;
    notify_secret_expiry::execute().await.unwrap();
    let later = laravel::time::today().plus(5.days()).to_string();

    app.put(format!("/secrets/{}", secret.id))
        .acting_as(&owner)
        .form([("name", "Stripe key"), ("expires_on", later.as_str())])
        .await
        .assert_redirect();
    notify_secret_expiry::execute().await.unwrap();

    let saved = Secret::find(secret.id).await.unwrap().unwrap();
    assert_eq!(saved.expires_on.map(|date| date.to_string()), Some(later));
    mail.assert_sent_times::<Message>(2);
}

#[laravel::test]
async fn the_command_reports_what_it_sent(app: Application) {
    let _mail = mail::fake();
    secret_expiring_in(&support::user().await, 3).await;

    app.command("secrets:notify-expiry")
        .await
        .assert_successful()
        .assert_error_output_contains("Expiry warnings sent: 1. Expired notices sent: 0.");
}
