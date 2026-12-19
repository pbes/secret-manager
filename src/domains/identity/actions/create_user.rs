use laravel::model::create;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::{Role, User};

use super::issue_invitation;

pub struct NewUser {
    pub name: String,
    pub email: String,
    pub role: Role,
    pub language: String,
}

/// Creates a user without a password and emails them an invitation to set one.
pub async fn execute(admin: &User, input: &NewUser) -> laravel::Result<User> {
    let user = create!(User {
        name: &input.name,
        email: input.email.to_lowercase(),
        role: input.role,
        language: &input.language,
    })
    .await?;
    let event = Event::new(action::USER_INVITED)
        .by(admin.id, &admin.email)
        .on(target_kind::USER, user.id, &user.email)
        .with(serde_json::json!({ "role": input.role, "language": input.language }));
    record_event::execute(&event).await?;
    issue_invitation::execute(&user).await?;

    Ok(user)
}
