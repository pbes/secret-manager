//! The size/arity limits cannot be silenced locally.

use regex::Regex;

use crate::source::SourceFile;
use crate::violation::Violation;

const RULE: &str = "no-lint-escape";

/// The only file allowed to relax a limit: it compiles `database/migrations` (see AGENTS.md).
const MIGRATIONS_MODULE: &str = "src/migrations.rs";

pub fn check(file: &SourceFile) -> Vec<Violation> {
    if file.relative == MIGRATIONS_MODULE {
        return Vec::new();
    }
    let pattern = Regex::new(r"(allow|expect|warn)\s*\([^)]*clippy::(too_many_lines|too_many_arguments|pedantic|all)")
        .expect("valid regex");

    matching_lines(file, &pattern, "clippy size/arity/pedantic lints must not be silenced")
}

pub fn check_frontend(file: &SourceFile) -> Vec<Violation> {
    let pattern = Regex::new(r"(eslint|oxlint)-disable").expect("valid regex");

    matching_lines(file, &pattern, "lint rules must not be disabled inline")
}

fn matching_lines(file: &SourceFile, pattern: &Regex, message: &str) -> Vec<Violation> {
    file.text
        .lines()
        .enumerate()
        .filter(|(_, line)| pattern.is_match(line))
        .map(|(index, _)| Violation::new(&file.path, index + 1, RULE, message))
        .collect()
}
