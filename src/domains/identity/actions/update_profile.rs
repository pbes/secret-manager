use laravel::model::update;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;

pub async fn execute(user: &mut User, name: &str) -> laravel::Result<()> {
    let before = user.name.clone();
    update!(user { name: name }).await?;
    let event = Event::new("profile.updated")
        .by(user.id, &user.email)
        .on("user", user.id, &user.email)
        .with(serde_json::json!({ "name": { "from": before, "to": name } }));

    record_event::execute(&event).await
}
