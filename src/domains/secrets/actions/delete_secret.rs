use laravel::model::update;

use crate::domains::audit::{Event, action, record_event, target_kind};
use crate::domains::identity::User;
use crate::domains::secrets::Secret;

pub async fn execute(actor: &User, mut secret: Secret) -> laravel::Result<()> {
    update!(secret { deleted_at: laravel::now() }).await?;
    let event =
        Event::new(action::SECRET_DELETED).by(actor.id, &actor.email).on(target_kind::SECRET, secret.id, &secret.name);

    record_event::execute(&event).await
}
