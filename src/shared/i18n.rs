//! Translations live in `lang/<locale>.json`, shared by the frontend and backend (emails).

use std::collections::BTreeMap;
use std::path::PathBuf;

pub const DEFAULT_LOCALE: &str = "en";

/// Locales with a translation file, sorted, always including the default.
pub fn available_locales() -> Vec<String> {
    let mut locales: Vec<String> = std::fs::read_dir(lang_dir()).map_or_else(
        |_| Vec::new(),
        |entries| entries.filter_map(Result::ok).filter_map(|entry| locale_of(&entry.path())).collect(),
    );
    if !locales.iter().any(|locale| locale == DEFAULT_LOCALE) {
        locales.push(DEFAULT_LOCALE.to_owned());
    }
    locales.sort();

    locales
}

pub fn is_available(locale: &str) -> bool {
    available_locales().iter().any(|available| available == locale)
}

/// Translates `key` into `locale`, falling back to English and then to the key itself.
pub fn translate(locale: &str, key: &str) -> String {
    lookup(locale, key).or_else(|| lookup(DEFAULT_LOCALE, key)).unwrap_or_else(|| key.to_owned())
}

fn lookup(locale: &str, key: &str) -> Option<String> {
    let path = lang_dir().join(format!("{locale}.json"));
    let text = std::fs::read_to_string(path).ok()?;
    let mut messages: BTreeMap<String, String> = serde_json::from_str(&text).ok()?;

    messages.remove(key)
}

fn lang_dir() -> PathBuf {
    laravel::config().app.base_path.join("lang")
}

fn locale_of(path: &std::path::Path) -> Option<String> {
    let is_json = path.extension().is_some_and(|extension| extension == "json");

    is_json.then(|| path.file_stem()?.to_str().map(str::to_owned)).flatten()
}
