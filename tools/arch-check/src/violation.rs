use std::path::{Path, PathBuf};
use std::process::ExitCode;

pub struct Violation {
    pub file: PathBuf,
    pub line: usize,
    pub rule: &'static str,
    pub message: String,
}

impl Violation {
    pub fn new(file: &Path, line: usize, rule: &'static str, message: impl Into<String>) -> Self {
        Self { file: file.to_path_buf(), line, rule, message: message.into() }
    }
}

pub fn report(root: &Path, violations: &[Violation]) -> ExitCode {
    for violation in violations {
        let file = violation.file.strip_prefix(root).unwrap_or(&violation.file);
        eprintln!("{}:{} [{}] {}", file.display(), violation.line, violation.rule, violation.message);
    }
    if violations.is_empty() {
        println!("arch-check: all architecture rules pass");
        return ExitCode::SUCCESS;
    }

    eprintln!("arch-check: {} violation(s)", violations.len());
    ExitCode::FAILURE
}
