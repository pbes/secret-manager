use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use serde::Serialize;

use crate::domains::identity::create_user::{self, NewUser};
use crate::domains::identity::update_user::{self, UserChanges};
use crate::domains::identity::{Invitation, MfaDevice, Role, User};
use crate::shared::i18n;

#[laravel::query]
#[derive(Serialize)]
pub struct UserFilters {
    pub q: Option<String>,
}

#[laravel::input]
#[validate(authenticated)]
pub struct NewUserForm {
    #[validate(required, max_length(255))]
    name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    email: String,
    #[validate(required)]
    role: Role,
    #[validate(required, max_length(16))]
    language: String,
}

#[laravel::input]
#[validate(authenticated)]
pub struct UserForm {
    #[validate(required, max_length(255))]
    name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email, ignore = route("user")))]
    email: String,
    #[validate(required)]
    role: Role,
}

#[derive(Serialize)]
struct UserRow {
    #[serde(flatten)]
    user: User,
    has_mfa: bool,
    invitation_pending: bool,
}

pub async fn index(Query(filters): Query<UserFilters>) -> laravel::Result<Page> {
    let users = User::query()
        .when_some(filters.q.clone(), |query, q| query.filter(User::name.contains(&q) | User::email.contains(&q)))
        .order_by(User::name)
        .get()
        .await?;
    let mut rows = Vec::with_capacity(users.len());
    for user in users {
        rows.push(row(user).await?);
    }
    let locales = i18n::available_locales();

    Ok(inertia::render("administration/Users", props! { users => rows, filters, locales }))
}

pub async fn store(
    Authenticated(admin): Authenticated<User>,
    Valid(form): Valid<NewUserForm>,
) -> laravel::Result<Redirect> {
    let input = NewUser { name: form.name, email: form.email, role: form.role, language: form.language };
    create_user::execute(&admin, &input).await?;
    inertia::flash("toast", "Invitation sent.")?;

    Ok(Redirect::back())
}

pub async fn update(
    Authenticated(admin): Authenticated<User>,
    mut user: User,
    Valid(form): Valid<UserForm>,
) -> laravel::Result<Redirect> {
    let changes = UserChanges { name: form.name, email: form.email, role: form.role };
    update_user::execute(&admin, &mut user, &changes).await?;
    inertia::flash("toast", "User saved.")?;

    Ok(Redirect::back())
}

async fn row(user: User) -> laravel::Result<UserRow> {
    let has_mfa = MfaDevice::query().filter(MfaDevice::user_id.eq(user.id)).exists().await?;
    let pending = Invitation::user_id.eq(user.id) & Invitation::accepted_at.is_null();
    let invitation_pending = user.password.is_none() && Invitation::query().filter(pending).exists().await?;

    Ok(UserRow { user, has_mfa, invitation_pending })
}
