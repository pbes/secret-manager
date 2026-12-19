//! Ed25519 hash chain: `signature_n = sign(signature_{n-1} ‖ sha256(canonical(row_n)))`.

use base64::Engine;
use base64::engine::general_purpose::STANDARD;
use ed25519_dalek::{SECRET_KEY_LENGTH, Signature, Signer, SigningKey, Verifier};
use serde::Serialize;
use sha2::{Digest, Sha256};

use crate::config::Security;

/// The fields covered by a row's hash, in a fixed order.
#[derive(Serialize)]
pub struct CanonicalRow<'a> {
    pub occurred_at_us: i64,
    pub actor_id: Option<i64>,
    pub actor_label: Option<&'a str>,
    pub impersonated_user_id: Option<i64>,
    pub impersonated_user_label: Option<&'a str>,
    pub action: &'a str,
    pub target_type: Option<&'a str>,
    pub target_id: Option<&'a str>,
    pub target_label: Option<&'a str>,
    pub changes: &'a str,
    pub ip_address: Option<&'a str>,
    pub user_agent: Option<&'a str>,
}

/// A fresh base64 signing key for `AUDIT_SIGNING_KEY`.
pub fn generate_key() -> String {
    let mut seed = [0_u8; SECRET_KEY_LENGTH];
    getrandom::fill(&mut seed).expect("the operating system provides randomness");

    STANDARD.encode(seed)
}

pub fn signing_key() -> laravel::Result<SigningKey> {
    let config = laravel::config();
    let security = config.section::<Security>();
    let encoded = security
        .audit_signing_key
        .as_deref()
        .ok_or_else(|| laravel::Error::msg("AUDIT_SIGNING_KEY is not configured"))?;
    let bytes = STANDARD.decode(encoded.trim())?;
    let seed: [u8; SECRET_KEY_LENGTH] = bytes.try_into().map_err(|_| {
        laravel::Error::msg(format!("AUDIT_SIGNING_KEY must be {SECRET_KEY_LENGTH} bytes, base64 encoded"))
    })?;

    Ok(SigningKey::from_bytes(&seed))
}

pub fn row_hash(row: &CanonicalRow<'_>) -> String {
    let json = serde_json::to_string(row).expect("canonical rows serialize");

    hex::encode(Sha256::digest(json.as_bytes()))
}

pub fn sign(key: &SigningKey, previous: Option<&str>, row_hash: &str) -> String {
    let signature = key.sign(&message(previous, row_hash));

    STANDARD.encode(signature.to_bytes())
}

pub fn verify(key: &SigningKey, previous: Option<&str>, row_hash: &str, signature: &str) -> bool {
    let Ok(bytes) = STANDARD.decode(signature) else {
        return false;
    };
    let Ok(signature) = Signature::from_slice(&bytes) else {
        return false;
    };

    key.verifying_key().verify(&message(previous, row_hash), &signature).is_ok()
}

fn message(previous: Option<&str>, row_hash: &str) -> Vec<u8> {
    format!("{}\n{row_hash}", previous.unwrap_or_default()).into_bytes()
}
