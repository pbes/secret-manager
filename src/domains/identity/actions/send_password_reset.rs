use laravel::auth::Passwords;
use laravel::mail;
use laravel::prelude::*;

use crate::domains::identity::User;
use crate::domains::identity::handlers::password_resets;
use crate::shared::i18n::translate;
use crate::shared::mail::Notice;

/// Emails a reset link when the address belongs to an active user; silent otherwise.
pub async fn execute(passwords: &Passwords<User>, email: &str) -> laravel::Result<()> {
    passwords
        .send_reset_link_with(email, async |user, token| {
            let url = route!(password_resets::create, token = &token, email = &user.email)?;
            mail::to(&user).send(notice(&user, url).into_message()).await?;
            Ok(())
        })
        .await
}

fn notice(user: &User, url: String) -> Notice {
    let t = |key: &str| translate(&user.language, key);

    Notice {
        subject: t("mail.password_reset.subject"),
        heading: t("mail.password_reset.heading").replace(":name", &user.name),
        lines: vec![t("mail.password_reset.body"), t("mail.password_reset.expiry")],
        action: Some((t("mail.password_reset.action"), url)),
    }
}
