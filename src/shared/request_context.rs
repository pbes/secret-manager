//! Captures who is calling (IP, user agent, impersonator) so the business log can record it.

use laravel::context;
use laravel::http::{Next, middleware};
use laravel::prelude::*;

pub const IMPERSONATOR_KEY: &str = "impersonator_id";

#[derive(Debug, Clone, Default, serde::Serialize, serde::Deserialize)]
pub struct RequestMeta {
    pub ip: Option<String>,
    pub user_agent: Option<String>,
    pub impersonator_id: Option<u64>,
}

#[middleware]
pub async fn capture_request_context(session: Session, request: Request, next: Next) -> Response {
    let meta = RequestMeta {
        ip: Some(request.ip().to_string()),
        user_agent: request.header("user-agent").map(str::to_owned),
        impersonator_id: session.get::<u64>(IMPERSONATOR_KEY),
    };
    context::add_hidden("request_meta", meta);

    next.run(request).await
}

/// The current request's metadata; empty outside HTTP requests (console, jobs).
pub fn current() -> RequestMeta {
    context::get_hidden::<RequestMeta>("request_meta").unwrap_or_default()
}
