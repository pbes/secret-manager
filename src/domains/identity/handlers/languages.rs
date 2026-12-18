use laravel::inertia;
use laravel::prelude::*;
use laravel::time::Timestamp;

use crate::domains::identity::User;
use crate::domains::identity::actions::change_language::{self, LanguageChoice};

#[laravel::input]
#[validate(authenticated)]
pub struct LanguageForm {
    #[validate(required, max_length(16))]
    language: String,
    #[validate(required)]
    chosen_at: Timestamp,
}

pub async fn update(
    Authenticated(mut user): Authenticated<User>,
    Valid(form): Valid<LanguageForm>,
) -> laravel::Result<Redirect> {
    let choice = LanguageChoice { language: form.language, chosen_at: form.chosen_at };
    let language = change_language::execute(&mut user, &choice).await?;
    inertia::flash("language", language)?;

    Ok(Redirect::back())
}
