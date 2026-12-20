use laravel::inertia::{self, Page};
use laravel::prelude::*;

use crate::domains::directory::home_page::HomePage;
use crate::domains::identity::User;

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    Ok(inertia::render("directory/Home", HomePage::load(&user).await?))
}
