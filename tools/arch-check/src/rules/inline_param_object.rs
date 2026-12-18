//! Parameter objects are bound to a variable first: `do_x(Params { .. })` is rejected.
//! Tuple-struct / enum-variant constructors (`Ok(..)`, `Some(..)`) are exempt.

use syn::visit::Visit;
use syn::{Expr, ExprCall, ExprMethodCall, File};

use crate::source::SourceFile;
use crate::violation::Violation;

const RULE: &str = "no-inline-param-object";

pub fn check(file: &SourceFile, syntax: &File) -> Vec<Violation> {
    let mut visitor = InlineStructVisitor { file, violations: Vec::new() };
    visitor.visit_file(syntax);

    visitor.violations
}

struct InlineStructVisitor<'a> {
    file: &'a SourceFile,
    violations: Vec<Violation>,
}

impl<'ast> Visit<'ast> for InlineStructVisitor<'_> {
    fn visit_expr_call(&mut self, call: &'ast ExprCall) {
        if !is_constructor(&call.func) {
            self.flag_struct_args(call.args.iter());
        }
        syn::visit::visit_expr_call(self, call);
    }

    fn visit_expr_method_call(&mut self, call: &'ast ExprMethodCall) {
        self.flag_struct_args(call.args.iter());
        syn::visit::visit_expr_method_call(self, call);
    }
}

impl InlineStructVisitor<'_> {
    fn flag_struct_args<'e>(&mut self, args: impl Iterator<Item = &'e Expr>) {
        for arg in args {
            if let Expr::Struct(literal) = arg {
                let line = literal.path.segments.first().map_or(0, |segment| segment.ident.span().start().line);
                let message = "bind the parameter object to a variable before passing it";
                self.violations.push(Violation::new(&self.file.path, line, RULE, message));
            }
        }
    }
}

fn is_constructor(func: &Expr) -> bool {
    let Expr::Path(path) = func else {
        return false;
    };

    path.path.segments.last().is_some_and(|segment| segment.ident.to_string().starts_with(char::is_uppercase))
}
