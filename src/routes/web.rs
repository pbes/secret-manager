use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::prelude::*;

use crate::domains::{administration, audit, directory, identity, secrets};

pub fn routes(route: &mut Router) {
    route.inertia("/one-pager", "marketing/OnePager");
    route.middleware(RedirectIfAuthenticated).group(identity::guest_routes);
    route.middleware((Authenticate, identity::enforce_session_lifetime)).group(signed_in);
    route.fallback(async || laravel::abort(404));
}

fn signed_in(route: &mut Router) {
    identity::account_routes(route);
    administration::impersonation_routes(route);
    route.middleware(identity::require_mfa_enrollment).group(enrolled);
}

fn enrolled(route: &mut Router) {
    identity::profile_routes(route);
    directory::routes(route);
    secrets::routes(route);
    route.prefix("/admin").middleware(identity::require_admin).group(|route| {
        administration::admin_routes(route);
        directory::admin_routes(route);
        audit::admin_routes(route);
    });
}
