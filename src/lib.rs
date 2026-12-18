mod app;
pub mod config;
mod console;
pub mod domains;
pub mod http;
mod migrations;
pub mod routes;
#[path = "../database/seeders/mod.rs"]
pub mod seeders;
pub mod shared;
pub mod testing;

pub use app::{configure, create};
