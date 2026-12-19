//! Foundation layer shared by every domain. Must never depend on `crate::domains`.

pub mod flash;
pub mod i18n;
pub mod mail;
pub mod request_context;
pub mod smtp;
pub mod tokens;
pub mod validation;
