use laravel::config::Section;

/// Instance-wide security settings, all read from the environment.
#[derive(Debug, Clone, Section)]
pub struct Security {
    /// Every user must enrol an authenticator before using the app.
    #[env("MFA_REQUIRED", default = false)]
    pub mfa_required: bool,
    /// Sessions end this many hours after login, whatever the activity.
    #[env("SESSION_ABSOLUTE_HOURS", default = 12)]
    pub session_absolute_hours: i64,
    /// Base64 Ed25519 seed that signs the business log chain.
    #[env("AUDIT_SIGNING_KEY")]
    pub audit_signing_key: Option<String>,
    /// Deleted groups and secrets are purged from the trash after this many days.
    #[env("TRASH_RETENTION_DAYS", default = 30)]
    pub trash_retention_days: i64,
    /// Invitation links expire after this many hours.
    #[env("INVITATION_TTL_HOURS", default = 72)]
    pub invitation_ttl_hours: i64,
    /// Comma-separated proxy networks to trust for client IPs, e.g. `10.0.0.0/8` or `*`.
    #[env("TRUSTED_PROXIES", separator = ",")]
    pub trusted_proxies: Vec<String>,
}
