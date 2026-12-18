mod action_shape;
mod domain_facade;
mod frontend_boundaries;
mod inline_param_object;
mod lint_escapes;
mod shared_independence;

use crate::source::SourceFile;
use crate::violation::Violation;

pub fn check_rust(file: &SourceFile) -> Vec<Violation> {
    let mut violations = lint_escapes::check(file);
    violations.extend(shared_independence::check(file));

    let syntax = match syn::parse_file(&file.text) {
        Ok(syntax) => syntax,
        Err(error) => return vec![parse_error(file, &error)],
    };
    violations.extend(action_shape::check(file, &syntax));
    violations.extend(domain_facade::check(file, &syntax));
    violations.extend(inline_param_object::check(file, &syntax));

    violations
}

pub fn check_frontend(file: &SourceFile) -> Vec<Violation> {
    let mut violations = frontend_boundaries::check(file);
    violations.extend(lint_escapes::check_frontend(file));

    violations
}

fn parse_error(file: &SourceFile, error: &syn::Error) -> Violation {
    let line = error.span().start().line;

    Violation::new(&file.path, line, "parse", error.to_string())
}
