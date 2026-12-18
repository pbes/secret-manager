//! SMTP mail transport (the framework ships none): Mailpit in development, any relay in production.

use laravel::mail::{Address, Email, SentMessage, Transport};
use lettre::message::{Mailbox, MultiPart, SinglePart, header::ContentType};
use lettre::transport::smtp::authentication::Credentials;
use lettre::{AsyncSmtpTransport, AsyncTransport, Message, Tokio1Executor};

use crate::config::Smtp;

pub struct SmtpTransport {
    mailer: AsyncSmtpTransport<Tokio1Executor>,
}

impl SmtpTransport {
    pub fn new(config: &Smtp) -> laravel::Result<Self> {
        let mut builder = match config.encryption.as_str() {
            "tls" => AsyncSmtpTransport::<Tokio1Executor>::relay(&config.host)?,
            "starttls" => AsyncSmtpTransport::<Tokio1Executor>::starttls_relay(&config.host)?,
            _ => AsyncSmtpTransport::<Tokio1Executor>::builder_dangerous(&config.host),
        };
        builder = builder.port(config.port);
        if let (Some(username), Some(password)) = (&config.username, &config.password) {
            builder = builder.credentials(Credentials::new(username.clone(), password.clone()));
        }

        Ok(Self { mailer: builder.build() })
    }
}

impl Transport for SmtpTransport {
    async fn send(&self, email: &Email) -> laravel::Result<SentMessage> {
        let message = build_message(email)?;
        self.mailer.send(message).await?;

        Ok(SentMessage::new(email.id()))
    }
}

fn build_message(email: &Email) -> laravel::Result<Message> {
    let mut builder = Message::builder().from(mailbox(email.from())?).subject(email.subject());
    for address in email.to() {
        builder = builder.to(mailbox(address)?);
    }
    for address in email.cc() {
        builder = builder.cc(mailbox(address)?);
    }
    for address in email.bcc() {
        builder = builder.bcc(mailbox(address)?);
    }
    for address in email.reply_to() {
        builder = builder.reply_to(mailbox(address)?);
    }

    Ok(builder.multipart(body(email))?)
}

fn body(email: &Email) -> MultiPart {
    let text = SinglePart::builder().header(ContentType::TEXT_PLAIN).body(email.text().unwrap_or_default().to_owned());
    let html = SinglePart::builder().header(ContentType::TEXT_HTML).body(email.html().unwrap_or_default().to_owned());

    MultiPart::alternative().singlepart(text).singlepart(html)
}

fn mailbox(address: &Address) -> laravel::Result<Mailbox> {
    let email = address.email().parse()?;

    Ok(Mailbox::new(address.name().map(str::to_owned), email))
}
