use laravel::model::model;
use laravel::time::Timestamp;

#[model]
pub struct BusinessLog {
    pub id: i64,
    pub occurred_at: Timestamp,
    pub actor_id: Option<i64>,
    pub actor_label: Option<String>,
    pub impersonated_user_id: Option<i64>,
    pub impersonated_user_label: Option<String>,
    pub action: String,
    pub target_type: Option<String>,
    pub target_id: Option<String>,
    pub target_label: Option<String>,
    pub changes: String,
    pub ip_address: Option<String>,
    pub user_agent: Option<String>,
    #[serde(skip)]
    pub previous_signature: Option<String>,
    #[serde(skip)]
    pub row_hash: String,
    #[serde(skip)]
    pub signature: String,
}
