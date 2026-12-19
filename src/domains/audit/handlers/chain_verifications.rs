use laravel::inertia;
use laravel::prelude::*;

use crate::domains::audit::{Event, action, record_event, verify_chain};
use crate::domains::identity::User;

pub async fn store(Authenticated(user): Authenticated<User>) -> laravel::Result<Redirect> {
    let report = verify_chain::execute().await?;
    let event = Event::new(action::AUDIT_CHAIN_VERIFIED).by(user.id, &user.email).with(serde_json::to_value(&report)?);
    record_event::execute(&event).await?;
    inertia::flash("chainReport", &report)?;

    Ok(Redirect::back())
}
