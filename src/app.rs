use laravel::Application;
use laravel::config::Config;
use laravel::container::Container;
use laravel::errors::Errors;
use laravel::foundation::ApplicationBuilder;
use laravel::http::MiddlewareConfig;
use laravel::http::middleware::{TokenMismatch, TrimStrings};
use laravel::inertia::{self, props};
use laravel::prelude::*;
use laravel::rate_limit::TooManyAttempts;
use laravel::validation::PasswordRule;

use crate::config::{Security, Smtp};
use crate::domains::identity::{PASSWORD_MIN_LENGTH, Users};
use crate::http::middleware::HandleInertiaRequests;
use crate::shared::flash::FLASH_STATUS;
use crate::shared::request_context::capture_request_context;
use crate::shared::smtp::SmtpTransport;
use crate::{migrations, routes};

/// Fields that hold secret material or passwords and must reach handlers byte for byte.
const UNTRIMMED_FIELDS: [&str; 5] = ["value", "password", "password_confirmation", "current_password", "code"];

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(migrations::migrations())
        .with_config(|config, _| {
            config.mail.add_mailer("smtp", laravel::config::mail::MailerConfig::custom("smtp"));
        })
        .with_services(|app| {
            app.instance(PasswordRule::min(PASSWORD_MIN_LENGTH));
            app.mail().extend("smtp", async |app, _| SmtpTransport::new(app.config().section::<Smtp>()));
        })
        .with_auth(|auth, _| {
            auth.session::<Users>();
        })
        .with_routing(|routing, _| {
            routing.web(routes::web::routes).api(routes::api::routes).health("/up");
        })
        .with_middleware(middleware)
        .with_errors(errors)
        .booted(require_audit_key)
}

fn middleware(middleware: &mut MiddlewareConfig, config: &Config) {
    let proxies = config.section::<Security>().trusted_proxies.clone();
    if !proxies.is_empty() {
        middleware.trust_proxies(proxies);
    }
    middleware.replace(TrimStrings::except(UNTRIMMED_FIELDS));
    middleware.web(|web| {
        web.append(capture_request_context).append(inertia::middleware(HandleInertiaRequests));
    });
}

fn errors(errors: &mut Errors, _: &Config) {
    errors.dont_flash(UNTRIMMED_FIELDS);
    errors.render(|_: &TokenMismatch, request, _| {
        request.header("x-inertia")?;
        Some(
            Redirect::back()
                .status(StatusCode::SEE_OTHER)
                .with(FLASH_STATUS, "The page expired. Please try again.")
                .into_response(),
        )
    });
    errors.render(|error: &TooManyAttempts, request, status| {
        let seconds = error.retry_after().as_secs().max(1);
        Some(
            request.inertia()?.render("Errors/TooManyAttempts", props! { seconds }).with_status(status).into_response(),
        )
    });
}

pub fn create() -> Application {
    configure().create()
}

/// The business log can't be signed without its key, so production refuses to serve without one.
async fn require_audit_key(app: Container) -> laravel::Result<()> {
    let serving = std::env::args().nth(1).is_none_or(|command| command == "serve");
    let config = app.config();
    if serving && config.app.env.is_production() && config.section::<Security>().audit_signing_key.is_none() {
        return Err(laravel::Error::msg("AUDIT_SIGNING_KEY is not set. Generate one with `audit:keygen`."));
    }

    Ok(())
}
