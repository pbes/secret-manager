//! Architecture checker: enforces the rules documented in AGENTS.md that clippy/oxlint cannot express.

mod rules;
mod source;
mod violation;

use std::path::PathBuf;
use std::process::ExitCode;

use violation::Violation;

fn main() -> ExitCode {
    let root = project_root();
    let violations = collect(&root);

    violation::report(&root, &violations)
}

fn project_root() -> PathBuf {
    std::env::args_os().nth(1).map_or_else(|| PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../.."), PathBuf::from)
}

fn collect(root: &std::path::Path) -> Vec<Violation> {
    let mut violations = Vec::new();

    for file in source::rust_files(root) {
        violations.extend(rules::check_rust(&file));
    }
    for file in source::frontend_files(root) {
        violations.extend(rules::check_frontend(&file));
    }

    violations
}
