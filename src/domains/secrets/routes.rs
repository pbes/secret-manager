use laravel::prelude::*;

use super::handlers::{
    permalinks, search, secret_copies, secret_moves, secret_reveals, secrets, version_restorations, version_reveals,
};

pub fn routes(route: &mut Router) {
    route.get("/search", search::index);
    route.get("/s/{key}", permalinks::show);
    route.post("/groups/{group}/secrets", secrets::store);
    route.get("/secrets/{secret}/edit", secrets::edit);
    route.put("/secrets/{secret}", secrets::update);
    route.delete("/secrets/{secret}", secrets::destroy);
    route.put("/secrets/{secret}/group", secret_moves::update);
    route.post("/secrets/{secret}/reveals", secret_reveals::store);
    route.post("/secrets/{secret}/copies", secret_copies::store);
    route.post("/secrets/{secret}/versions/{secret_version}/reveals", version_reveals::store);
    route.post("/secrets/{secret}/versions/{secret_version}/restorations", version_restorations::store);
}
