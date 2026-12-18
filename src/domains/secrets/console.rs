use laravel::console::{Console, command};
use laravel::schedule::{self, Schedule};

use super::actions::notify_secret_expiry;

/// Email the owners of secrets that expire soon (`SECRET_EXPIRY_NOTICE_DAYS`) or have expired.
#[command("secrets:notify-expiry")]
async fn notify_expiry_command(console: &mut Console) -> laravel::Result<u8> {
    let report = notify_secret_expiry::execute().await?;
    console.success(format!("Expiry warnings sent: {}. Expired notices sent: {}.", report.warned, report.expired));

    Ok(0)
}

async fn notify_expiry() -> laravel::Result<()> {
    notify_secret_expiry::execute().await.map(drop)
}

#[schedule::tasks]
fn schedule(schedule: &mut Schedule) {
    schedule.call(notify_expiry).name("notify-secret-expiry").daily_at("07:00");
}
