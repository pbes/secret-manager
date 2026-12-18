use laravel::model::update;
use laravel::time::Timestamp;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;

pub async fn execute(admin: &User, mut user: User) -> laravel::Result<()> {
    update!(user { deactivated_at: None::<Timestamp> }).await?;
    let event = Event::new("user.reactivated").by(admin.id, &admin.email).on("user", user.id, &user.email);

    record_event::execute(&event).await
}
