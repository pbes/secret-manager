//! A translated, single-call-to-action notification email rendered with `resources/views/mail/notice.html`.

use laravel::mail::Message;
use laravel::prelude::*;

pub struct Notice {
    pub subject: String,
    pub heading: String,
    pub lines: Vec<String>,
    /// Button label and URL.
    pub action: Option<(String, String)>,
}

impl Notice {
    pub fn into_message(self) -> Message {
        let (action_label, action_url) = self.action.unzip();
        let (heading, lines) = (self.heading, self.lines);

        Message::new()
            .subject(self.subject)
            .view(view("mail.notice", data! { heading, lines, action_label, action_url }))
    }
}
