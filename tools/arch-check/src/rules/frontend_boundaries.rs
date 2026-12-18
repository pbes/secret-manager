//! Frontend domains import each other only through the domain's `index.ts` (`@/domains/<name>`),
//! and `@/shared` never imports from a domain.

use regex::Regex;

use crate::source::SourceFile;
use crate::violation::Violation;

const RULE: &str = "frontend-domain-boundary";

pub fn check(file: &SourceFile) -> Vec<Violation> {
    let pattern = Regex::new(r#"from\s+['"]@/domains/([a-z-]+)(/[^'"]*)?['"]"#).expect("valid regex");
    let own_domain = frontend_domain(&file.relative);
    let in_shared = file.relative.starts_with("resources/js/shared/");

    file.text
        .lines()
        .enumerate()
        .filter_map(|(index, line)| {
            let captures = pattern.captures(line)?;
            let target = captures.get(1)?.as_str();
            let reaches_inside = captures.get(2).is_some();
            let allowed = !in_shared && (own_domain == Some(target) || !reaches_inside);
            (!allowed).then(|| violation(file, index + 1, target))
        })
        .collect()
}

fn frontend_domain(relative: &str) -> Option<&str> {
    relative.strip_prefix("resources/js/domains/")?.split('/').next()
}

fn violation(file: &SourceFile, line: usize, target: &str) -> Violation {
    let message = format!("import `@/domains/{target}` through its index only (shared code must not import domains)");

    Violation::new(&file.path, line, RULE, message)
}
