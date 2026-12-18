use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("secrets", |table| {
            table.date("expires_on").nullable();
            table.timestamp_tz("expiry_warned_at").nullable();
            table.timestamp_tz("expired_notified_at").nullable();
            table.index(["expires_on"]);
        })
        .await
}
