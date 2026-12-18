use laravel::model::update;

use crate::domains::audit::{Event, record_event};
use crate::domains::identity::User;
use crate::domains::secrets::Secret;

pub async fn execute(actor: &User, mut secret: Secret) -> laravel::Result<()> {
    update!(secret { deleted_at: laravel::now() }).await?;
    let event = Event::new("secret.deleted").by(actor.id, &actor.email).on("secret", secret.id, &secret.name);

    record_event::execute(&event).await
}
