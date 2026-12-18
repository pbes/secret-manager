use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    create_mfa_devices(tx).await?;
    create_recovery_codes(tx).await?;
    create_invitations(tx).await
}

async fn create_mfa_devices(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("mfa_devices", |table| {
            table.uuid("id").primary();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("name");
            table.text("secret");
            table.big_integer("last_used_step").nullable();
            table.timestamp_tz("last_used_at").nullable();
            table.timestamps_tz();
        })
        .await
}

async fn create_recovery_codes(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("recovery_codes", |table| {
            table.uuid("id").primary();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("code_hash").length(64);
            table.timestamp_tz("used_at").nullable();
            table.timestamps_tz();
            table.index(["user_id", "code_hash"]);
        })
        .await
}

async fn create_invitations(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("invitations", |table| {
            table.uuid("id").primary();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("token_hash").length(64).unique();
            table.timestamp_tz("expires_at");
            table.timestamp_tz("accepted_at").nullable();
            table.timestamps_tz();
        })
        .await
}
