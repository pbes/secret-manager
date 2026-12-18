use laravel::prelude::*;

use super::handlers::{
    group_restorations, impersonations, mfa_resets, secret_restorations, trash, user_deactivations, user_invitations,
    users,
};

/// Registered inside the admin-only route group.
pub fn admin_routes(route: &mut Router) {
    route.get("/users", users::index);
    route.post("/users", users::store);
    route.put("/users/{user}", users::update);
    route.post("/users/{user}/invitation", user_invitations::store);
    route.post("/users/{user}/deactivation", user_deactivations::store);
    route.delete("/users/{user}/deactivation", user_deactivations::destroy);
    route.post("/users/{user}/mfa-reset", mfa_resets::store);
    route.post("/users/{user}/impersonation", impersonations::store);
    route.get("/trash", trash::index);
    route.post("/trash/groups/{group}/restoration", group_restorations::store);
    route.post("/trash/secrets/{secret}/restoration", secret_restorations::store);
}

/// Available to any signed-in session that is currently impersonating.
pub fn impersonation_routes(route: &mut Router) {
    route.delete("/impersonation", impersonations::destroy);
}
