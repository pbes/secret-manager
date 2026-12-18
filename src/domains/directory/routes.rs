use laravel::prelude::*;

use super::handlers::{group_members, group_moves, groups, home};

pub fn routes(route: &mut Router) {
    route.get("/", home::index);
    route.post("/groups", groups::store);
    route.get("/groups/{group}", groups::show);
    route.get("/groups/{group}/edit", groups::edit);
    route.put("/groups/{group}", groups::update);
    route.delete("/groups/{group}", groups::destroy);
    route.put("/groups/{group}/parent", group_moves::update);
}

/// Registered inside the admin-only route group (memberships are admin-managed).
pub fn admin_routes(route: &mut Router) {
    route.post("/groups/{group}/members", group_members::store);
    route.put("/groups/{group}/members/{membership}", group_members::update);
    route.delete("/groups/{group}/members/{membership}", group_members::destroy);
}
