use laravel::model::create;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::{RecoveryCode, User};
use crate::shared::tokens;

const CODE_COUNT: usize = 10;

/// Replaces the user's recovery codes; the plain codes are only ever returned here.
pub async fn execute(user: &User) -> laravel::Result<Vec<String>> {
    RecoveryCode::query().filter(RecoveryCode::user_id.eq(user.id)).delete().await?;
    let codes: Vec<String> = (0..CODE_COUNT).map(|_| new_code()).collect();
    for code in &codes {
        create!(RecoveryCode { user_id: user.id, code_hash: tokens::sha256_hex(code) }).await?;
    }
    let event = Event::new("mfa.recovery_codes_regenerated").by(user.id, &user.email).on("user", user.id, &user.email);
    record_event::execute(&event).await?;

    Ok(codes)
}

fn new_code() -> String {
    let raw = tokens::random_hex(5);

    format!("{}-{}", &raw[..5], &raw[5..])
}
