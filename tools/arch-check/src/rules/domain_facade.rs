//! Domain boundaries: a domain's `mod.rs` keeps its submodules private and exposes a facade via `pub use`.
//! Rust's privacy rules then stop other domains from reaching into its internals.

use syn::{File, Item, Visibility};

use crate::source::SourceFile;
use crate::violation::Violation;

const RULE: &str = "domain-facade";

pub fn check(file: &SourceFile, syntax: &File) -> Vec<Violation> {
    if !is_domain_root(&file.relative) {
        return Vec::new();
    }

    syntax.items.iter().filter_map(|item| exposed_module(file, item)).collect()
}

fn is_domain_root(relative: &str) -> bool {
    relative
        .strip_prefix("src/domains/")
        .is_some_and(|rest| rest.ends_with("/mod.rs") && rest.matches('/').count() == 1)
}

fn exposed_module(file: &SourceFile, item: &Item) -> Option<Violation> {
    let Item::Mod(module) = item else {
        return None;
    };
    if matches!(module.vis, Visibility::Inherited) {
        return None;
    }
    let line = module.ident.span().start().line;
    let message = format!("submodule `{}` must be private; re-export the facade with `pub use`", module.ident);

    Some(Violation::new(&file.path, line, RULE, message))
}
