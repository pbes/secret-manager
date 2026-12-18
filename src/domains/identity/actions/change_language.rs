use laravel::model::update;
use laravel::time::Timestamp;
use laravel::validation::invalid;

use crate::domains::identity::User;
use crate::shared::i18n;

pub struct LanguageChoice {
    pub language: String,
    /// When the choice was made in the browser; the newer of browser and profile wins.
    pub chosen_at: Timestamp,
}

/// Stores the language unless the profile already holds a newer choice. Returns the language in effect.
pub async fn execute(user: &mut User, choice: &LanguageChoice) -> laravel::Result<String> {
    if !i18n::is_available(&choice.language) {
        invalid!(language => "This language is not available.");
    }
    let is_newer = user.language_changed_at.is_none_or(|stored| choice.chosen_at > stored);
    if is_newer {
        update!(user { language: &choice.language, language_changed_at: choice.chosen_at }).await?;
    }

    Ok(user.language.clone())
}
