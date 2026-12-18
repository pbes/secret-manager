use app::domains::audit::{Event, record_event, verify_chain};
use laravel::db;
use laravel::testing::prelude::*;

async fn record(count: usize) {
    for index in 0..count {
        let event = Event::new("test.event").with(json!({ "index": index }));
        record_event::execute(&event).await.unwrap();
    }
}

#[laravel::test]
async fn an_untouched_chain_verifies(app: Application) {
    record(3).await;

    let report = verify_chain::execute().await.unwrap();

    assert_eq!(report.first_broken_id, None);
    app.command("audit:verify").await.assert_successful();
}

#[laravel::test]
async fn the_database_refuses_updates_and_deletes(_app: Application) {
    record(1).await;

    assert!(db::query!("UPDATE business_logs SET action = 'x'").statement().await.is_err());
    assert!(db::query!("DELETE FROM business_logs").statement().await.is_err());
}

#[laravel::test]
async fn tampering_is_detected(app: Application) {
    record(3).await;
    db::query!("ALTER TABLE business_logs DISABLE TRIGGER USER").statement().await.unwrap();
    db::query!("UPDATE business_logs SET action = 'tampered' WHERE id = (SELECT min(id) + 1 FROM business_logs)")
        .statement()
        .await
        .unwrap();

    let report = verify_chain::execute().await.unwrap();

    assert!(report.first_broken_id.is_some());
    app.command("audit:verify").await.assert_failed();
}
