//! `src/shared` is the foundation layer: it must never depend on a business domain.

use crate::source::SourceFile;
use crate::violation::Violation;

const RULE: &str = "shared-independence";

pub fn check(file: &SourceFile) -> Vec<Violation> {
    if !file.relative.starts_with("src/shared/") {
        return Vec::new();
    }

    file.text
        .lines()
        .enumerate()
        .filter(|(_, line)| !line.trim_start().starts_with("//") && line.contains("crate::domains"))
        .map(|(index, _)| Violation::new(&file.path, index + 1, RULE, "src/shared must not use crate::domains"))
        .collect()
}
