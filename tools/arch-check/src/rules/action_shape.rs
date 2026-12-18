//! Single-function actions: every `src/domains/<d>/actions/<verb_noun>.rs` exposes exactly one `pub async fn execute`.

use syn::{File, Item, Visibility};

use crate::source::SourceFile;
use crate::violation::Violation;

const RULE: &str = "single-function-action";

pub fn check(file: &SourceFile, syntax: &File) -> Vec<Violation> {
    if !is_action_file(&file.relative) {
        return Vec::new();
    }
    let public_fns: Vec<&syn::ItemFn> = syntax.items.iter().filter_map(public_fn).collect();

    match public_fns.as_slice() {
        [only] => check_signature(file, only),
        _ => vec![Violation::new(&file.path, 1, RULE, wrong_count(public_fns.len()))],
    }
}

fn is_action_file(relative: &str) -> bool {
    let Some(rest) = relative.strip_prefix("src/domains/") else {
        return false;
    };
    let parts: Vec<&str> = rest.split('/').collect();

    parts.len() == 3 && parts[1] == "actions" && parts[2] != "mod.rs"
}

fn public_fn(item: &Item) -> Option<&syn::ItemFn> {
    match item {
        Item::Fn(function) if matches!(function.vis, Visibility::Public(_)) => Some(function),
        _ => None,
    }
}

fn check_signature(file: &SourceFile, function: &syn::ItemFn) -> Vec<Violation> {
    let line = function.sig.ident.span().start().line;
    let mut violations = Vec::new();

    if function.sig.ident != "execute" {
        violations.push(Violation::new(&file.path, line, RULE, "the action's public function must be named `execute`"));
    }
    if function.sig.asyncness.is_none() {
        violations.push(Violation::new(&file.path, line, RULE, "the action's `execute` must be `async`"));
    }

    violations
}

fn wrong_count(count: usize) -> String {
    format!("an action file must expose exactly one `pub fn execute`, found {count} public functions")
}
