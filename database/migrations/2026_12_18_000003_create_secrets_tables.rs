use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    create_secrets(tx).await?;
    tx.query("CREATE UNIQUE INDEX secrets_slug_unique ON secrets (lower(slug)) WHERE slug IS NOT NULL")
        .statement()
        .await?;
    tx.query("CREATE UNIQUE INDEX secrets_group_name_unique ON secrets (group_id, lower(name)) WHERE deleted_at IS NULL")
        .statement()
        .await?;
    create_versions(tx).await
}

async fn create_secrets(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("secrets", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("group_id").references("groups").restrict_on_delete();
            table.string("name");
            table.text("description").nullable();
            table.text("public_value").nullable();
            table.string("slug").nullable();
            table.timestamp_tz("deleted_at").nullable();
            table.timestamps_tz();
            table.index(["group_id"]);
        })
        .await
}

async fn create_versions(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("secret_versions", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("secret_id").constrained().cascade_on_delete();
            table.integer("version");
            table.text("value");
            table.foreign_id("created_by").nullable().references("users").null_on_delete();
            table.timestamps_tz();
            table.unique(["secret_id", "version"]);
        })
        .await
}
