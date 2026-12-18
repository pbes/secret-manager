use sha2::{Digest, Sha256};

/// A URL-safe random token with `bytes` bytes of entropy, hex encoded.
pub fn random_hex(bytes: usize) -> String {
    let mut buffer = vec![0_u8; bytes];
    getrandom::fill(&mut buffer).expect("the operating system provides randomness");

    hex::encode(buffer)
}

/// SHA-256 of `value`, hex encoded; used to store high-entropy tokens without keeping them.
pub fn sha256_hex(value: &str) -> String {
    hex::encode(Sha256::digest(value.as_bytes()))
}
