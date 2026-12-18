//! Helpers shared by every feature-test crate (`#[path]`-included from each `main.rs`).
#![allow(dead_code)]

use app::domains::audit::BusinessLog;
use app::domains::directory::{Group, Membership, MembershipRole};
use app::domains::identity::{MfaDevice, User, current_totp_code, new_totp_secret};
use app::domains::secrets::{Secret, create_secret};
use laravel::model::create;

pub const PASSWORD: &str = "correct horse battery";

pub async fn user() -> User {
    User::factory().create().await.unwrap()
}

pub async fn admin() -> User {
    User::factory().admin().create().await.unwrap()
}

pub async fn group(parent: Option<&Group>, hidden: bool) -> Group {
    let parent_id = parent.map(|parent| parent.id);
    create!(Group::factory() { parent_id: parent_id, hidden: hidden }).await.unwrap()
}

pub async fn member(group: &Group, user: &User, role: MembershipRole) {
    create!(Membership { group_id: group.id, user_id: user.id, role: role }).await.unwrap();
}

/// A secret with value `value`, created through the real action so it has a first version.
pub async fn secret(group: &Group, name: &str, value: &str) -> Secret {
    let author = admin().await;
    let input = create_secret::NewSecret {
        group_id: group.id,
        name: name.to_owned(),
        description: None,
        public_value: Some(format!("{name} public")),
        slug: None,
        expires_on: None,
        value: value.to_owned(),
    };
    create_secret::execute(&author, &input).await.unwrap()
}

/// Gives the user an authenticator and returns its base32 seed.
pub async fn add_device(user: &User) -> String {
    let secret = new_totp_secret();
    create!(MfaDevice { user_id: user.id, name: "Phone", secret: &secret }).await.unwrap();
    secret
}

pub fn totp(secret: &str) -> String {
    current_totp_code(secret).unwrap()
}

/// The most recent business-log entry with this action.
pub async fn last_log(action: &str) -> Option<BusinessLog> {
    BusinessLog::query().filter(BusinessLog::action.eq(action)).order_by(BusinessLog::id.desc()).first().await.unwrap()
}

pub async fn assert_logged(action: &str) -> BusinessLog {
    last_log(action).await.unwrap_or_else(|| panic!("expected a `{action}` business-log entry"))
}

/// A user's id as the business log stores it.
pub fn log_id(user: &User) -> Option<i64> {
    i64::try_from(user.id).ok()
}
