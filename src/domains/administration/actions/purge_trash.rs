use laravel::prelude::*;

use crate::config::Security;
use crate::domains::directory::purge_deleted_groups;
use crate::domains::secrets::purge_deleted_secrets;

/// Deletes trashed secrets, then trashed groups, older than `TRASH_RETENTION_DAYS`.
pub async fn execute() -> laravel::Result<()> {
    let days = laravel::config().section::<Security>().trash_retention_days;
    let cutoff = (laravel::now() - (days * 24).hours()).timestamp();
    purge_deleted_secrets::execute(cutoff).await?;
    purge_deleted_groups::execute(cutoff).await?;

    Ok(())
}
