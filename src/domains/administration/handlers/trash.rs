use laravel::inertia::{self, Page, props};

use crate::config::Security;
use crate::domains::directory::Group;
use crate::domains::secrets::Secret;

pub async fn index() -> laravel::Result<Page> {
    let groups =
        Group::query().filter(Group::deleted_at.is_not_null()).order_by(Group::deleted_at.desc()).get().await?;
    let secrets =
        Secret::query().filter(Secret::deleted_at.is_not_null()).order_by(Secret::deleted_at.desc()).get().await?;
    let retention_days = laravel::config().section::<Security>().trash_retention_days;

    Ok(inertia::render("administration/Trash", props! { groups, secrets, retention_days }))
}
