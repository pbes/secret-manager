use laravel::prelude::*;

use super::handlers::{
    invitations, languages, mfa_devices, password_reset_links, password_resets, profile, profile_passwords,
    recovery_codes, sessions, two_factor_challenges,
};
use super::middleware::forbid_while_impersonating;

/// Routes for signed-out visitors.
pub fn guest_routes(route: &mut Router) {
    route.get("/login", sessions::create);
    route.post("/login", sessions::store);
    route.get("/two-factor-challenge", two_factor_challenges::create);
    route.post("/two-factor-challenge", two_factor_challenges::store);
    route.get("/forgot-password", password_reset_links::create);
    route.post("/forgot-password", password_reset_links::store);
    route.get("/reset-password/{token}", password_resets::create);
    route.post("/reset-password", password_resets::store);
    route.get("/invitations/{token}", invitations::show);
    route.post("/invitations/{token}", invitations::update);
}

/// Signed-in routes that stay reachable before MFA enrolment.
pub fn account_routes(route: &mut Router) {
    route.post("/logout", sessions::destroy);
    route.put("/profile/language", languages::update);
    route.middleware(forbid_while_impersonating).group(|route| {
        route.get("/profile/mfa-devices/create", mfa_devices::create);
        route.post("/profile/mfa-devices", mfa_devices::store);
    });
}

pub fn profile_routes(route: &mut Router) {
    route.get("/profile", profile::edit);
    route.put("/profile", profile::update);
    route.middleware(forbid_while_impersonating).group(|route| {
        route.put("/profile/password", profile_passwords::update);
        route.delete("/profile/mfa-devices/{mfa_device}", mfa_devices::destroy);
        route.post("/profile/recovery-codes", recovery_codes::store);
    });
}
