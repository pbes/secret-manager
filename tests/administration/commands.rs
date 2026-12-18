use app::domains::identity::{Role, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_create_admin_command_bootstraps_an_admin(app: Application) {
    app.command("user:create-admin --email=First@Example.com --name=First")
        .expects_password("Password (at least 12 characters)", "a strong first password")
        .await
        .assert_successful();

    let admin = User::first_where(User::email.eq("first@example.com")).await.unwrap().unwrap();
    assert_eq!(admin.role, Role::Admin);
}
