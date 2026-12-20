//! Business log: append-only, Ed25519 hash-chained record of every business action.

mod actions;
mod console;
mod event;
mod handlers;
mod models;
mod queries;
mod routes;
mod signing;

pub use actions::{record_event, verify_chain};
pub use event::{Event, Target, action, target_kind};
pub use handlers::{business_log_exports, business_logs, chain_verifications};
pub use models::BusinessLog;
pub use queries::recent_targets;
pub use routes::admin_routes;
pub use signing::generate_key;
