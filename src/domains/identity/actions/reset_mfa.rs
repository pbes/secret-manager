use laravel::mail;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::{MfaDevice, RecoveryCode, User};
use crate::shared::i18n::translate;
use crate::shared::mail::Notice;

/// Removes every authenticator and recovery code of `user`, who must enrol again.
pub async fn execute(admin: &User, user: &User) -> laravel::Result<()> {
    MfaDevice::query().filter(MfaDevice::user_id.eq(user.id)).delete().await?;
    RecoveryCode::query().filter(RecoveryCode::user_id.eq(user.id)).delete().await?;
    let event = Event::new("user.mfa_reset").by(admin.id, &admin.email).on("user", user.id, &user.email);
    record_event::execute(&event).await?;

    mail::to(user).send(notice(user).into_message()).await?;

    Ok(())
}

fn notice(user: &User) -> Notice {
    let t = |key: &str| translate(&user.language, key);

    Notice {
        subject: t("mail.mfa_reset.subject"),
        heading: t("mail.mfa_reset.heading").replace(":name", &user.name),
        lines: vec![t("mail.mfa_reset.body")],
        action: None,
    }
}
