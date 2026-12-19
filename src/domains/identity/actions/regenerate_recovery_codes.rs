use laravel::model::create;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::{RecoveryCode, User};
use crate::shared::tokens;

const CODE_COUNT: usize = 10;
/// Each code is two groups of hex digits, `xxxxx-xxxxx`; one byte is two hex digits.
const CODE_GROUP_DIGITS: usize = 5;
const CODE_BYTES: usize = CODE_GROUP_DIGITS;

/// Replaces the user's recovery codes; the plain codes are only ever returned here.
pub async fn execute(user: &User) -> laravel::Result<Vec<String>> {
    RecoveryCode::query().filter(RecoveryCode::user_id.eq(user.id)).delete().await?;
    let codes: Vec<String> = (0..CODE_COUNT).map(|_| new_code()).collect();
    for code in &codes {
        create!(RecoveryCode { user_id: user.id, code_hash: tokens::sha256_hex(code) }).await?;
    }
    let event = Event::new(action::MFA_RECOVERY_CODES_REGENERATED).by(user.id, &user.email).on(
        target_kind::USER,
        user.id,
        &user.email,
    );
    record_event::execute(&event).await?;

    Ok(codes)
}

fn new_code() -> String {
    let raw = tokens::random_hex(CODE_BYTES);
    let (first, second) = raw.split_at(CODE_GROUP_DIGITS);

    format!("{first}-{second}")
}
