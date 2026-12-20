//! Secrets: metadata, encrypted versions, reveal/copy, moves and search.

mod actions;
mod console;
mod handlers;
mod models;
mod queries;
mod routes;
mod secret_page;

pub use actions::{create_secret, notify_secret_expiry, purge_deleted_secrets, restore_secret};
pub use handlers::{
    permalinks, search, secret_copies, secret_moves, secret_reveals, secrets, version_restorations, version_reveals,
};
pub use models::{Secret, SecretFactory, SecretVersion};
pub use queries::{SecretSummary, find_by_key, recently_used, secret_counts, secret_summaries};
pub use routes::routes;
