use laravel::config::Section;

/// SMTP transport settings (Mailpit in development).
#[derive(Debug, Clone, Section)]
pub struct Smtp {
    #[env("MAIL_HOST", default = "localhost")]
    pub host: String,
    #[env("MAIL_PORT", default = 1025)]
    pub port: u16,
    #[env("MAIL_USERNAME")]
    pub username: Option<String>,
    #[env("MAIL_PASSWORD")]
    pub password: Option<String>,
    /// `none`, `starttls` or `tls`.
    #[env("MAIL_ENCRYPTION", default = "none")]
    pub encryption: String,
}
