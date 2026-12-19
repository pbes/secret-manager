use laravel::model::update;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;

pub async fn execute(user: &mut User, name: &str) -> laravel::Result<()> {
    let before = user.name.clone();
    update!(user { name: name }).await?;
    let event = Event::new(action::PROFILE_UPDATED)
        .by(user.id, &user.email)
        .on(target_kind::USER, user.id, &user.email)
        .with(serde_json::json!({ "name": { "from": before, "to": name } }));

    record_event::execute(&event).await
}
