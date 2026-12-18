//! Administration: user management, impersonation, trash and bootstrap commands.

mod actions;
mod console;
mod handlers;
mod routes;

pub use actions::{purge_trash, start_impersonation, stop_impersonation};
pub use handlers::{
    group_restorations, impersonations, mfa_resets, secret_restorations, trash, user_deactivations, user_invitations,
    users,
};
pub use routes::{admin_routes, impersonation_routes};
