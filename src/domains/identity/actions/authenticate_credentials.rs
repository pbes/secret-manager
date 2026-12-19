use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::validation::invalid;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;

const MAX_LOGIN_ATTEMPTS: u32 = 5;
const LOCKOUT_MINUTES: i64 = 15;

pub struct Credentials {
    pub email: String,
    pub password: Password,
    pub ip: String,
}

/// Checks an email/password pair (throttled per email + IP) without logging the user in.
pub async fn execute(auth: &Auth<User>, credentials: &Credentials) -> laravel::Result<User> {
    let key = format!("login:{}|{}", credentials.email, credentials.ip);
    if let Err(throttled) = rate_limit::attempt(&key, Limit::per(MAX_LOGIN_ATTEMPTS, LOCKOUT_MINUTES.minutes())).await?
    {
        record_failure(action::AUTH_LOCKOUT, &credentials.email).await?;
        let seconds = throttled.retry_after().as_secs().max(1);
        invalid!(email => format!("Too many login attempts. Please try again in {seconds} seconds."));
    }
    let Some(user) = auth.validate(&credentials.email, &credentials.password).await? else {
        record_failure(action::AUTH_LOGIN_FAILED, &credentials.email).await?;
        invalid!(email => "These credentials do not match our records.");
    };
    rate_limit::clear(&key).await?;

    Ok(user)
}

async fn record_failure(action: &'static str, email: &str) -> laravel::Result<()> {
    let event = Event::new(action).on(target_kind::USER, email, email);

    record_event::execute(&event).await
}
