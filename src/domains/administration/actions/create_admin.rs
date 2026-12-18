use laravel::hash::{self, Password};
use laravel::model::create;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::{Role, User};

pub struct NewAdmin {
    pub name: String,
    pub email: String,
    pub password: Password,
}

/// Creates an active admin with a password (used by the `user:create-admin` command).
pub async fn execute(input: &NewAdmin) -> laravel::Result<User> {
    let password = hash::make(&input.password).await?;
    let admin =
        create!(User { name: &input.name, email: input.email.to_lowercase(), password: password, role: Role::Admin })
            .await?;
    let event = Event::new("user.admin_created_from_cli").on("user", admin.id, &admin.email);
    record_event::execute(&event).await?;

    Ok(admin)
}
