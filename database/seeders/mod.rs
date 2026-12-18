//! Demo data for local development: `laravel db:seed` (run automatically by the dev container).

use laravel::db::seeder;
use laravel::model::create;
use laravel::str::Uuid;

use crate::domains::directory::{Group, Membership, MembershipRole};
use crate::domains::identity::{Role, User};
use crate::domains::secrets::create_secret::{self, NewSecret};

pub const DEMO_PASSWORD: &str = "correct horse battery";

#[seeder(default)]
pub async fn database() -> laravel::Result<()> {
    if User::first_where(User::email.eq("admin@example.com")).await?.is_some() {
        return Ok(());
    }
    let admin = demo_user("Ada Admin", "admin@example.com", Role::Admin).await?;
    let editor = demo_user("Eddie Editor", "editor@example.com", Role::User).await?;
    let viewer = demo_user("Vera Viewer", "viewer@example.com", Role::User).await?;
    demo_tree(&admin, &editor, &viewer).await
}

async fn demo_user(name: &str, email: &str, role: Role) -> laravel::Result<User> {
    create!(User::factory() { name: name, email: email, role: role }).await
}

async fn demo_tree(admin: &User, editor: &User, viewer: &User) -> laravel::Result<()> {
    let infrastructure = demo_group(None, "Infrastructure", false).await?;
    let production = demo_group(Some(infrastructure.id), "Production", false).await?;
    let staging = demo_group(Some(infrastructure.id), "Staging", false).await?;
    let finance = demo_group(None, "Finance", true).await?;
    demo_group(Some(finance.id), "Payroll", true).await?;

    member(&infrastructure, viewer, MembershipRole::Viewer).await?;
    member(&infrastructure, editor, MembershipRole::Viewer).await?;
    member(&staging, editor, MembershipRole::Editor).await?;

    demo_secret(admin, production.id, ("Database", Some("postgres://db.internal:5432/app"), "s3cr3t-prod-password"))
        .await?;
    demo_secret(admin, production.id, ("Stripe API key", Some("Live mode"), "sk_live_demo_0000000000")).await?;
    demo_secret(admin, staging.id, ("Database", Some("postgres://db.staging:5432/app"), "staging-password")).await?;
    demo_secret(admin, finance.id, ("Bank portal", Some("finance@example.com"), "demo-bank-password")).await?;

    Ok(())
}

async fn demo_group(parent_id: Option<Uuid>, name: &str, hidden: bool) -> laravel::Result<Group> {
    create!(Group { parent_id: parent_id, name: name, hidden: hidden }).await
}

async fn member(group: &Group, user: &User, role: MembershipRole) -> laravel::Result<()> {
    create!(Membership { group_id: group.id, user_id: user.id, role: role }).await?;

    Ok(())
}

async fn demo_secret(
    admin: &User,
    group_id: Uuid,
    (name, public_value, value): (&str, Option<&str>, &str),
) -> laravel::Result<()> {
    let input = NewSecret {
        group_id,
        name: name.to_owned(),
        description: None,
        public_value: public_value.map(str::to_owned),
        slug: None,
        expires_on: None,
        value: value.to_owned(),
    };
    create_secret::execute(admin, &input).await?;

    Ok(())
}
