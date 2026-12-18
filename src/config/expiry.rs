use laravel::config::Section;

/// When secret owners hear about an approaching expiry date.
#[derive(Debug, Clone, Section)]
pub struct Expiry {
    /// Owners get a warning this many days before a secret's expiry date, and a notice on the day itself.
    #[env("SECRET_EXPIRY_NOTICE_DAYS", default = 14)]
    pub notice_days: i64,
}
