use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    create_table(tx).await?;
    add_indexes(tx).await?;
    protect_append_only(tx).await
}

async fn create_table(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("business_logs", |table| {
            table.id();
            table.timestamp_tz("occurred_at");
            table.big_integer("actor_id").nullable();
            table.string("actor_label").nullable();
            table.big_integer("impersonated_user_id").nullable();
            table.string("impersonated_user_label").nullable();
            table.string("action");
            table.string("target_type").nullable();
            table.string("target_id").nullable();
            table.string("target_label").nullable();
            table.text("changes");
            table.string("ip_address").length(45).nullable();
            table.text("user_agent").nullable();
            table.text("previous_signature").nullable();
            table.string("row_hash").length(64);
            table.text("signature");
        })
        .await
}

async fn add_indexes(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("business_logs", |table| {
            table.index(["occurred_at"]);
            table.index(["action"]);
            table.index(["actor_id"]);
            table.index(["target_type", "target_id"]);
        })
        .await
}

async fn protect_append_only(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    let statements = [
        "CREATE FUNCTION business_logs_append_only() RETURNS trigger LANGUAGE plpgsql AS $$ \
         BEGIN RAISE EXCEPTION 'business_logs is append-only'; END; $$",
        "CREATE TRIGGER business_logs_no_update_delete BEFORE UPDATE OR DELETE ON business_logs \
         FOR EACH ROW EXECUTE FUNCTION business_logs_append_only()",
        "CREATE TRIGGER business_logs_no_truncate BEFORE TRUNCATE ON business_logs \
         FOR EACH STATEMENT EXECUTE FUNCTION business_logs_append_only()",
    ];
    for statement in statements {
        tx.query(statement).statement().await?;
    }

    Ok(())
}
