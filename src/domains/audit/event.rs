use serde_json::Value;

/// What happened, recorded by [`crate::domains::audit::record_event`].
#[derive(Debug, Clone)]
pub struct Event {
    pub action: &'static str,
    /// The authenticated user performing the action (the impersonated user while impersonating).
    pub user: Option<(u64, String)>,
    pub target: Option<Target>,
    /// Structured details. Never put secret values in here.
    pub changes: Value,
}

#[derive(Debug, Clone)]
pub struct Target {
    pub kind: &'static str,
    pub id: String,
    pub label: String,
}

impl Event {
    pub fn new(action: &'static str) -> Self {
        Self { action, user: None, target: None, changes: Value::Object(serde_json::Map::new()) }
    }

    #[must_use]
    pub fn by(mut self, id: u64, label: impl Into<String>) -> Self {
        self.user = Some((id, label.into()));
        self
    }

    #[must_use]
    pub fn on(mut self, kind: &'static str, id: impl std::fmt::Display, label: impl Into<String>) -> Self {
        self.target = Some(Target { kind, id: id.to_string(), label: label.into() });
        self
    }

    #[must_use]
    pub fn with(mut self, changes: Value) -> Self {
        self.changes = changes;
        self
    }
}

/// Business-log action names, stored verbatim in `business_logs.action`.
pub mod action {
    pub const AUDIT_CHAIN_VERIFIED: &str = "audit.chain_verified";
    pub const AUDIT_EXPORTED: &str = "audit.exported";

    pub const AUTH_LOCKOUT: &str = "auth.lockout";
    pub const AUTH_LOGIN: &str = "auth.login";
    pub const AUTH_LOGIN_FAILED: &str = "auth.login_failed";
    pub const AUTH_LOGOUT: &str = "auth.logout";
    pub const AUTH_MFA_FAILED: &str = "auth.mfa_failed";
    pub const AUTH_PASSWORD_CHANGED: &str = "auth.password_changed";
    pub const AUTH_PASSWORD_RESET: &str = "auth.password_reset";

    pub const GROUP_CREATED: &str = "group.created";
    pub const GROUP_DELETED: &str = "group.deleted";
    pub const GROUP_MOVED: &str = "group.moved";
    pub const GROUP_PURGED: &str = "group.purged";
    pub const GROUP_RESTORED: &str = "group.restored";
    pub const GROUP_UPDATED: &str = "group.updated";

    pub const MEMBERSHIP_ADDED: &str = "membership.added";
    pub const MEMBERSHIP_REMOVED: &str = "membership.removed";
    pub const MEMBERSHIP_UPDATED: &str = "membership.updated";

    pub const MFA_DEVICE_ADDED: &str = "mfa.device_added";
    pub const MFA_DEVICE_REMOVED: &str = "mfa.device_removed";
    pub const MFA_RECOVERY_CODE_USED: &str = "mfa.recovery_code_used";
    pub const MFA_RECOVERY_CODES_REGENERATED: &str = "mfa.recovery_codes_regenerated";

    pub const PROFILE_UPDATED: &str = "profile.updated";

    pub const SECRET_COPIED: &str = "secret.copied";
    pub const SECRET_CREATED: &str = "secret.created";
    pub const SECRET_DELETED: &str = "secret.deleted";
    pub const SECRET_EXPIRED: &str = "secret.expired";
    pub const SECRET_EXPIRY_WARNED: &str = "secret.expiry_warned";
    pub const SECRET_MOVED: &str = "secret.moved";
    pub const SECRET_PURGED: &str = "secret.purged";
    pub const SECRET_RESTORED: &str = "secret.restored";
    pub const SECRET_REVEALED: &str = "secret.revealed";
    pub const SECRET_UPDATED: &str = "secret.updated";
    pub const SECRET_VERSION_RESTORED: &str = "secret.version_restored";
    pub const SECRET_VERSION_REVEALED: &str = "secret.version_revealed";

    pub const USER_ADMIN_CREATED_FROM_CLI: &str = "user.admin_created_from_cli";
    pub const USER_DEACTIVATED: &str = "user.deactivated";
    pub const USER_IMPERSONATION_STARTED: &str = "user.impersonation_started";
    pub const USER_IMPERSONATION_STOPPED: &str = "user.impersonation_stopped";
    pub const USER_INVITATION_ACCEPTED: &str = "user.invitation_accepted";
    pub const USER_INVITATION_RESENT: &str = "user.invitation_resent";
    pub const USER_INVITED: &str = "user.invited";
    pub const USER_MFA_RESET: &str = "user.mfa_reset";
    pub const USER_REACTIVATED: &str = "user.reactivated";
    pub const USER_UPDATED: &str = "user.updated";
}

/// What an event is about, stored in `business_logs.target_type`.
pub mod target_kind {
    pub const GROUP: &str = "group";
    pub const MFA_DEVICE: &str = "mfa_device";
    pub const SECRET: &str = "secret";
    pub const USER: &str = "user";
}
