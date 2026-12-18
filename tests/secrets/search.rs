use laravel::testing::prelude::*;

use crate::support;

#[laravel::test]
async fn search_returns_only_what_the_user_may_see(app: Application) {
    let user = support::user().await;
    let open = support::group(None, false).await;
    let hidden = support::group(None, true).await;
    support::secret(&open, "Mail server", "x").await;
    support::secret(&hidden, "Mail backup", "y").await;

    let response = app.get("/search?q=mail").acting_as(&user).await;

    response.assert_ok().assert_json_matches(|json| json.has_count("secrets", 1).etc());
}
