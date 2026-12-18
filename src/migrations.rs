//! Database migrations are compiled into the binary from `database/migrations`.
//! Sanctioned exception (see AGENTS.md): migrations may exceed the 20-line function limit.
#![allow(clippy::too_many_lines)]

laravel::db::migrations!(pub fn migrations = "database/migrations");
