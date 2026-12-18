use laravel::console::{Console, command};

use super::{signing, verify_chain};

/// Generate a new `AUDIT_SIGNING_KEY` for the business log chain.
#[command("audit:keygen")]
async fn keygen(console: &mut Console) {
    console.line(signing::generate_key());
}

/// Verify the business log's hash chain and signatures.
#[command("audit:verify")]
async fn verify(console: &mut Console) -> laravel::Result<u8> {
    let report = verify_chain::execute().await?;
    match report.first_broken_id {
        None => {
            console.success(format!("Business log intact: {} entries verified.", report.checked));
            Ok(0)
        }
        Some(id) => {
            console.error(format!("Business log broken at entry #{id} (after {} entries).", report.checked));
            Ok(1)
        }
    }
}
