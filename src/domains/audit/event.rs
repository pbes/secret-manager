use serde_json::Value;

/// What happened, recorded by [`crate::domains::audit::record_event`].
#[derive(Debug, Clone)]
pub struct Event {
    pub action: &'static str,
    /// The authenticated user performing the action (the impersonated user while impersonating).
    pub user: Option<(u64, String)>,
    pub target: Option<Target>,
    /// Structured details. Never put secret values in here.
    pub changes: Value,
}

#[derive(Debug, Clone)]
pub struct Target {
    pub kind: &'static str,
    pub id: String,
    pub label: String,
}

impl Event {
    pub fn new(action: &'static str) -> Self {
        Self { action, user: None, target: None, changes: Value::Object(serde_json::Map::new()) }
    }

    #[must_use]
    pub fn by(mut self, id: u64, label: impl Into<String>) -> Self {
        self.user = Some((id, label.into()));
        self
    }

    #[must_use]
    pub fn on(mut self, kind: &'static str, id: impl std::fmt::Display, label: impl Into<String>) -> Self {
        self.target = Some(Target { kind, id: id.to_string(), label: label.into() });
        self
    }

    #[must_use]
    pub fn with(mut self, changes: Value) -> Self {
        self.changes = changes;
        self
    }
}
