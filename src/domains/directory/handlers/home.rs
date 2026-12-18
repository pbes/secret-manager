use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

use crate::domains::directory::AccessMap;
use crate::domains::directory::presenters::{self, GroupCard};
use crate::domains::identity::User;
use crate::domains::secrets::secret_counts;

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let access = AccessMap::for_user(&user).await?;
    let counts = secret_counts(&access.browsable_ids()).await?;
    let roots: Vec<GroupCard> =
        access.visible_children(None).into_iter().map(|group| presenters::card(&access, group, &counts)).collect();
    let can_create_root = user.is_admin();

    Ok(inertia::render("directory/Home", props! { roots, can_create_root }))
}
