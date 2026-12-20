use laravel::inertia::{self, Props, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::config::{Expiry, Security};
use crate::domains::directory;
use crate::domains::identity::User;
use crate::shared::flash::FLASH_STATUS;
use crate::shared::i18n;
use crate::shared::request_context::IMPERSONATOR_KEY;

/// The running build's version, shown in the page footer.
const APP_VERSION: &str = env!("CARGO_PKG_VERSION");

pub struct HandleInertiaRequests;

#[derive(Serialize)]
struct SharedUser {
    id: u64,
    name: String,
    email: String,
    is_admin: bool,
    language: String,
    language_changed_at: Option<laravel::time::Timestamp>,
}

#[derive(Serialize)]
struct Impersonator {
    name: String,
}

impl inertia::Middleware for HandleInertiaRequests {
    async fn share(&self, request: &Request) -> laravel::Result<Props> {
        let session = request.session().ok();
        let signed_in = request.user::<User>().await?;
        let nav_groups = nav_groups(signed_in.as_ref()).await?;
        let user = signed_in.map(shared_user);
        let impersonator =
            impersonator(session.as_ref().and_then(|session| session.get::<u64>(IMPERSONATOR_KEY))).await?;

        Ok(props! {
            app_name => laravel::config().app.name.clone(),
            app_version => APP_VERSION,
            auth => props! { user, impersonator },
            nav_groups => nav_groups,
            locales => i18n::available_locales(),
            mfa_required => laravel::config().section::<Security>().mfa_required,
            expiry_notice_days => laravel::config().section::<Expiry>().notice_days,
            status => session.and_then(|session| session.get::<String>(FLASH_STATUS)),
        })
    }

    fn error_page(&self) -> Option<&str> {
        Some("Error")
    }
}

async fn nav_groups(user: Option<&User>) -> laravel::Result<Vec<directory::NavGroup>> {
    match user {
        Some(user) => directory::navigation(user).await,
        None => Ok(Vec::new()),
    }
}

async fn impersonator(id: Option<u64>) -> laravel::Result<Option<Impersonator>> {
    let Some(id) = id else {
        return Ok(None);
    };

    Ok(User::find(id).await?.map(|admin| Impersonator { name: admin.name }))
}

fn shared_user(user: User) -> SharedUser {
    SharedUser {
        id: user.id,
        is_admin: user.is_admin(),
        name: user.name,
        email: user.email,
        language: user.language,
        language_changed_at: user.language_changed_at,
    }
}
