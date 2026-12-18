use laravel::auth::{Authenticatable, RememberToken};
use laravel::crypt::Encrypted;
use laravel::hash::PasswordHash;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::str::Uuid;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum Role {
    Admin,
    User,
}

#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: u64,
    pub name: String,
    pub email: String,
    #[serde(skip)]
    pub password: Option<PasswordHash>,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    #[default]
    pub role: Role,
    #[default]
    pub language: String,
    pub language_changed_at: Option<Timestamp>,
    pub deactivated_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl User {
    pub fn is_admin(&self) -> bool {
        self.role == Role::Admin
    }

    pub fn is_active(&self) -> bool {
        self.deactivated_at.is_none()
    }

    /// True when this user is the only active admin left.
    pub async fn is_last_active_admin(&self) -> laravel::Result<bool> {
        if !self.is_admin() {
            return Ok(false);
        }
        let others = User::role.eq(Role::Admin) & User::deactivated_at.is_null() & User::id.ne(self.id);

        Ok(!User::query().filter(others).exists().await?)
    }

    pub async fn has_mfa(&self) -> laravel::Result<bool> {
        MfaDevice::query().filter(MfaDevice::user_id.eq(self.id)).exists().await
    }
}

impl From<&User> for laravel::mail::Address {
    fn from(user: &User) -> Self {
        Self::new(&user.email).with_name(&user.name)
    }
}

#[factory(User)]
pub struct UserFactory;

impl UserFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<User> {
        create!(User {
            name: fake.name(),
            email: fake.unique().email(),
            password: "correct horse battery",
            role: Role::User,
        })
    }

    pub fn admin(self) -> Self {
        self.state(|user, _| user.role(Role::Admin))
    }

    pub fn deactivated(self) -> Self {
        self.state(|user, _| user.deactivated_at(laravel::now()))
    }

    pub fn invited(self) -> Self {
        self.state(|user, _| user.password(None::<PasswordHash>))
    }
}

#[model]
pub struct MfaDevice {
    pub id: Uuid,
    pub user_id: u64,
    pub name: String,
    #[serde(skip)]
    pub secret: Encrypted<String>,
    #[serde(skip)]
    pub last_used_step: Option<i64>,
    pub last_used_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model]
pub struct RecoveryCode {
    pub id: Uuid,
    pub user_id: u64,
    #[serde(skip)]
    pub code_hash: String,
    pub used_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model]
pub struct Invitation {
    pub id: Uuid,
    pub user_id: u64,
    #[serde(skip)]
    pub token_hash: String,
    pub expires_at: Timestamp,
    pub accepted_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Invitation {
    pub fn is_usable(&self) -> bool {
        self.accepted_at.is_none() && self.expires_at > laravel::now().timestamp()
    }
}
