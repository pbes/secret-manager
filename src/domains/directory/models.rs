use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::prelude::*;
use laravel::str::Uuid;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

#[model]
pub struct Group {
    pub id: Uuid,
    pub parent_id: Option<Uuid>,
    pub name: String,
    pub description: Option<String>,
    #[default]
    pub hidden: bool,
    pub deleted_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Group {
    pub fn is_deleted(&self) -> bool {
        self.deleted_at.is_some()
    }
}

#[factory(Group)]
pub struct GroupFactory;

impl GroupFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Group> {
        create!(Group { name: fake.unique().slug(), hidden: false })
    }

    pub fn hidden(self) -> Self {
        self.state(|group, _| group.hidden(true))
    }

    pub fn child_of(self, parent: &Group) -> Self {
        let parent_id = parent.id;
        self.state(move |group, _| group.parent_id(parent_id))
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum MembershipRole {
    Viewer,
    Editor,
}

#[model(table = "group_user")]
pub struct Membership {
    pub id: Uuid,
    pub group_id: Uuid,
    pub user_id: u64,
    pub role: MembershipRole,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
