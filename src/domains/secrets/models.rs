use laravel::crypt::Encrypted;
use laravel::model::{BelongsTo, Faker, IntoCreate, create, factory, model};
use laravel::str::Uuid;
use laravel::time::{Timestamp, civil};

use crate::domains::directory::Group;

/// A secret's metadata. The value lives encrypted in [`SecretVersion`], so lists never decrypt it.
#[model]
pub struct Secret {
    pub id: Uuid,
    pub group_id: Uuid,
    #[belongs_to]
    pub group: BelongsTo<Group>,
    pub name: String,
    pub description: Option<String>,
    pub public_value: Option<String>,
    pub slug: Option<String>,
    /// From this day on the secret counts as expired.
    pub expires_on: Option<civil::Date>,
    #[serde(skip)]
    pub expiry_warned_at: Option<Timestamp>,
    #[serde(skip)]
    pub expired_notified_at: Option<Timestamp>,
    pub deleted_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Secret {
    pub fn is_deleted(&self) -> bool {
        self.deleted_at.is_some()
    }

    /// The permalink key: the slug when set, otherwise the id.
    pub fn key(&self) -> String {
        self.slug.clone().unwrap_or_else(|| self.id.to_string())
    }
}

#[factory(Secret)]
pub struct SecretFactory;

impl SecretFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Secret> {
        create!(Secret { group: Group::factory(), name: fake.unique().slug() })
    }

    pub fn in_group(self, group: &Group) -> Self {
        let group_id = group.id;
        self.state(move |secret, _| secret.group_id(group_id))
    }
}

#[model]
pub struct SecretVersion {
    pub id: Uuid,
    pub secret_id: Uuid,
    pub version: i32,
    #[serde(skip)]
    pub value: Encrypted<String>,
    pub created_by: Option<u64>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
