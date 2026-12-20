# What is this?

**Secret Manager: your team's passwords and API keys, on your own servers.**

Secret Manager keeps credentials encrypted in your own PostgreSQL, shares them through a tree of groups, and signs every reveal into a tamper-evident log. No third-party cloud and no per-seat billing: your servers, your database, your keys.

Every picture below is a capture of the real app. GitHub shows the light or dark version to match your theme.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/directory-dark.jpg">
  <img src="docs/screenshots/directory-light.jpg" alt="A group page: the group tree in the sidebar and a secrets table with one secret expiring in 9 days and one expired">
</picture>

---

## Organised the way your company is

Groups nest as deep as you need, and the sidebar shows the whole tree you're allowed to see. Give someone viewer or editor on a group and it applies to everything below it. Hidden groups stay out of sight for everyone who isn't a member.

- Viewer and editor roles, inherited down the tree
- Recently used secrets on the home page, ready to copy again
- Hidden groups for sensitive teams
- Permalinks that keep working after a move

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/home-dark.jpg">
  <img src="docs/screenshots/home-light.jpg" alt="The directory home with recently used secrets and the top-level groups">
</picture>

## Values that don't linger on screen

Secrets stay masked until someone asks. Copy and Reveal sit on every row of the table, so there's no page to open first. A revealed value shows in place and hides itself after 30 seconds, and Copy clears the clipboard 30 seconds later where the browser allows.

- AES-256-GCM encryption at rest
- Every reveal and copy is logged
- Esc hides a value straight away

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/reveal-dark.jpg">
  <img src="docs/screenshots/reveal-light.jpg" alt="A secret revealed in its table row, hiding itself in 29 seconds">
</picture>

## Know before a credential goes stale

Give a secret an expiry date and its creator gets an email ahead of time, then again on the day. Expired and soon-expiring secrets are flagged wherever they appear.

- Warning window set with `SECRET_EXPIRY_NOTICE_DAYS`
- Every edit keeps the previous encrypted version
- Editors view and restore old versions, and the view is logged

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/history-dark.jpg">
  <img src="docs/screenshots/history-light.jpg" alt="An expired secret with three versions in its history">
</picture>

## Access you can explain

Admins grant membership per group, and the members panel shows who has what. When someone can't see a secret, an admin can act as that user and see exactly what they see.

- Impersonation with a persistent banner, logged start and stop
- Moving a secret needs editor rights on both groups
- Deleting needs the name typed, and lands in the trash

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/members-dark.jpg">
  <img src="docs/screenshots/members-light.jpg" alt="The members panel of a group with two viewers">
</picture>

## A business log that proves itself

Sign-ins, changes, reveals and copies go into an append-only log. Each entry is chained with an Ed25519 signature, so tampering in the database shows up when you verify the chain.

- Verify from the admin screen or with `audit:verify`
- Filter by actor, action, target and date; export to CSV
- Records the real admin behind an impersonation

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/log-dark.jpg">
  <img src="docs/screenshots/log-light.jpg" alt="The business log after verifying the chain">
</picture>

## Onboarding without shared passwords

Invite people by email with an expiring link. Require two-factor for everyone, reset it when a phone is lost, and promote or deactivate users from one table.

- TOTP on several devices, plus ten recovery codes
- One switch makes two-factor mandatory for the whole instance
- Sign-in throttling, with failed logins and lockouts logged

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/users-dark.jpg">
  <img src="docs/screenshots/users-light.jpg" alt="The user list with roles, status and two-factor state">
</picture>

---

## And the everyday details

**Search from anywhere.** Press Ctrl K, or use the search field at the top of the sidebar, to find groups and secrets by name, description or public value. Results only show what you're allowed to see.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/search-dark.jpg">
  <img src="docs/screenshots/search-light.jpg" alt="The search dialog listing matching groups and secrets">
</picture>

**A trash that forgives.** Deleted groups and secrets wait in the trash until an admin restores them or the scheduled purge removes them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/trash-dark.jpg">
  <img src="docs/screenshots/trash-light.jpg" alt="The trash with a deleted secret ready to restore">
</picture>

## More capabilities

| Capability | What you get |
| --- | --- |
| **Light and dark** | Follows the system setting, or pick one per browser. |
| **Ready to translate** | Every string lives in `lang/*.json`, and each user picks a language. |
| **One Docker image** | Published to Docker Hub as [`pbes/secret-manager`](https://hub.docker.com/r/pbes/secret-manager). Bring PostgreSQL and an SMTP server. |
| **Key rotation** | Keep old keys in `APP_PREVIOUS_KEYS` and re-encrypt everything with one command. |

## Try it

See [README.md](README.md) for development setup and the production install.
