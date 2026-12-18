use laravel::prelude::*;

use super::handlers::{business_log_exports, business_logs, chain_verifications};

/// Registered inside the admin-only route group.
pub fn admin_routes(route: &mut Router) {
    route.get("/business-log", business_logs::index);
    route.get("/business-log/export", business_log_exports::show);
    route.post("/business-log/verification", chain_verifications::store);
}
