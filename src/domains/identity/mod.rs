//! Identity: users, sign-in, MFA, invitations, password resets, profile.

mod actions;
mod handlers;
mod middleware;
mod models;
mod provider;
mod routes;
mod totp;

pub use actions::complete_login::STARTED_AT_KEY;
pub use actions::{
    complete_login, create_user, deactivate_user, issue_invitation, reactivate_user, reset_mfa, update_user,
};
pub use handlers::{invitations, mfa_devices, password_resets, profile, sessions, two_factor_challenges};
pub use middleware::{enforce_session_lifetime, require_admin, require_mfa_enrollment};
pub use models::{Invitation, MfaDevice, RecoveryCode, Role, User, UserFactory};
pub use provider::Users;
pub use routes::{account_routes, guest_routes, profile_routes};
/// Shortest password accepted anywhere: sign-up, reset, profile and the CLI.
pub const PASSWORD_MIN_LENGTH: usize = 12;

pub use totp::{current_code as current_totp_code, new_secret as new_totp_secret};
