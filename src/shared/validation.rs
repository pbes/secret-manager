use laravel::db;
use laravel::validation::InvalidInput;

/// Turns a unique-index violation into a validation error on `field`.
pub fn unique_as_invalid<T>(result: laravel::Result<T>, field: &str, message: &str) -> laravel::Result<T> {
    result.map_err(|error| {
        if !db::is_unique_violation(&error) {
            return error;
        }
        let mut errors = InvalidInput::new();
        errors.add(field, message);
        errors.into()
    })
}
