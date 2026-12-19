use laravel::model::update;
use laravel::time::Timestamp;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;

pub async fn execute(admin: &User, mut user: User) -> laravel::Result<()> {
    update!(user { deactivated_at: None::<Timestamp> }).await?;
    let event =
        Event::new(action::USER_REACTIVATED).by(admin.id, &admin.email).on(target_kind::USER, user.id, &user.email);

    record_event::execute(&event).await
}
