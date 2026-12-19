use laravel::console::{Console, command};
use laravel::model::update;
use laravel::stream::TryStreamExt;

use crate::domains::identity::MfaDevice;
use crate::domains::secrets::SecretVersion;

const CHUNK_SIZE: u64 = 200;

/// Re-encrypt secret values and authenticator seeds still using a key from `APP_PREVIOUS_KEYS`.
#[command("secrets:reencrypt")]
pub async fn reencrypt(console: &mut Console) -> laravel::Result<()> {
    let versions = reencrypt_versions().await?;
    let devices = reencrypt_devices().await?;
    console.success(format!("Re-encrypted {versions} secret versions and {devices} authenticators."));
    console.line("Once this has run everywhere, remove the old key from APP_PREVIOUS_KEYS.");

    Ok(())
}

async fn reencrypt_versions() -> laravel::Result<u64> {
    let mut rows = SecretVersion::query().lazy_by_id(CHUNK_SIZE);
    let mut count = 0;
    while let Some(mut version) = rows.try_next().await? {
        if version.value.uses_previous_key() {
            let value = version.value.clone().into_inner();
            update!(version { value: value }).await?;
            count += 1;
        }
    }

    Ok(count)
}

async fn reencrypt_devices() -> laravel::Result<u64> {
    let mut rows = MfaDevice::query().lazy_by_id(CHUNK_SIZE);
    let mut count = 0;
    while let Some(mut device) = rows.try_next().await? {
        if device.secret.uses_previous_key() {
            let secret = device.secret.clone().into_inner();
            update!(device { secret: secret }).await?;
            count += 1;
        }
    }

    Ok(count)
}
