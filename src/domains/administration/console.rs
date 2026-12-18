use laravel::console::{Console, command};
use laravel::hash::Password;
use laravel::schedule::{self, Schedule};

use super::actions::create_admin::{self, NewAdmin};
use super::actions::purge_trash;

/// Create an admin user (use it once to bootstrap a fresh installation).
#[command("user:create-admin")]
async fn create_admin_command(
    #[arg(long)] email: Option<String>,
    #[arg(long)] name: Option<String>,
    console: &mut Console,
) -> laravel::Result<u8> {
    let email = ask_unless_given(console, email, "Email address").await?;
    let name = ask_unless_given(console, name, "Full name").await?;
    let password = console
        .password("Password (at least 12 characters)")
        .required(true)
        .validate(
            |password: &String| {
                if password.chars().count() >= 12 { Ok(()) } else { Err("Use at least 12 characters.") }
            },
        )
        .await?;
    let input = NewAdmin { name, email, password: Password::from(password) };
    let admin = create_admin::execute(&input).await?;
    console.success(format!("Admin {} created. Sign in and enrol an authenticator.", admin.email));

    Ok(0)
}

async fn ask_unless_given(console: &mut Console, given: Option<String>, question: &str) -> laravel::Result<String> {
    match given {
        Some(value) => Ok(value),
        None => Ok(console.ask(question).required(true).await?),
    }
}

#[schedule::tasks]
fn schedule(schedule: &mut Schedule) {
    schedule.call(purge_trash::execute).name("purge-trash").daily_at("03:00");
}
