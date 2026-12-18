use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("users", |table| {
            table.id();
            table.string("name");
            table.string("email").unique();
            table.string("password").nullable();
            table.remember_token();
            table.string("role").default("user");
            table.string("language").length(16).default("en");
            table.timestamp_tz("language_changed_at").nullable();
            table.timestamp_tz("deactivated_at").nullable();
            table.timestamps_tz();
        })
        .await
}
