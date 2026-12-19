use laravel::mail;
use laravel::model::create;
use laravel::prelude::*;

use crate::config::Security;
use crate::domains::identity::handlers::invitations;
use crate::domains::identity::{Invitation, User};
use crate::shared::i18n::translate;
use crate::shared::mail::Notice;
use crate::shared::tokens;

const INVITATION_TOKEN_BYTES: usize = 32;

/// Replaces any open invitation for `user` and emails a fresh set-password link.
pub async fn execute(user: &User) -> laravel::Result<()> {
    let open = Invitation::user_id.eq(user.id) & Invitation::accepted_at.is_null();
    Invitation::query().filter(open).delete().await?;
    let token = tokens::random_hex(INVITATION_TOKEN_BYTES);
    let hours = laravel::config().section::<Security>().invitation_ttl_hours;
    create!(Invitation {
        user_id: user.id,
        token_hash: tokens::sha256_hex(&token),
        expires_at: laravel::now() + hours.hours(),
    })
    .await?;
    let url = route!(invitations::show, &token)?;

    mail::to(user).send(notice(user, url, hours).into_message()).await?;

    Ok(())
}

fn notice(user: &User, url: String, hours: i64) -> Notice {
    let t = |key: &str| translate(&user.language, key);

    Notice {
        subject: t("mail.invitation.subject").replace(":app", &laravel::config().app.name),
        heading: t("mail.invitation.heading").replace(":name", &user.name),
        lines: vec![t("mail.invitation.body"), t("mail.invitation.expiry").replace(":hours", &hours.to_string())],
        action: Some((t("mail.invitation.action"), url)),
    }
}
