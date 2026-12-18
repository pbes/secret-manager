//! Session user provider: deactivated users are never found, so their sessions end on the next request.

use laravel::auth::UserProvider;
use laravel::hash::PasswordHash;
use laravel::model::update;

use super::models::User;

#[laravel::container::singleton]
pub struct Users;

impl UserProvider for Users {
    type User = User;

    async fn find(&self, id: &u64) -> laravel::Result<Option<User>> {
        User::query().filter(User::id.eq(*id) & User::deactivated_at.is_null()).first().await
    }

    async fn find_for_login(&self, email: &str) -> laravel::Result<Option<User>> {
        User::query().filter(User::email.eq(email.to_lowercase()) & User::deactivated_at.is_null()).first().await
    }

    async fn update_password(&self, user: &User, password: &PasswordHash) -> laravel::Result<()> {
        let mut user = user.clone();
        update!(user { password: password.clone() }).await?;

        Ok(())
    }

    async fn update_remember_token(&self, user: &User, token: &str) -> laravel::Result<()> {
        let mut user = user.clone();
        update!(user { remember_token: token }).await?;

        Ok(())
    }
}
