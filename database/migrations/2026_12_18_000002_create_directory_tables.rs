use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    create_groups(tx).await?;
    tx.query(
        "CREATE UNIQUE INDEX groups_sibling_name_unique ON groups \
         (COALESCE(parent_id, '00000000-0000-0000-0000-000000000000'::uuid), lower(name)) \
         WHERE deleted_at IS NULL",
    )
    .statement()
    .await?;
    create_memberships(tx).await
}

async fn create_groups(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("groups", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("parent_id").nullable().references("groups").restrict_on_delete();
            table.string("name");
            table.text("description").nullable();
            table.boolean("hidden").default(false);
            table.timestamp_tz("deleted_at").nullable();
            table.timestamps_tz();
            table.index(["parent_id"]);
        })
        .await
}

async fn create_memberships(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("group_user", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("group_id").constrained().cascade_on_delete();
            table.foreign_id("user_id").constrained().cascade_on_delete();
            table.string("role");
            table.timestamps_tz();
            table.unique(["group_id", "user_id"]);
        })
        .await
}
