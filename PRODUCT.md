# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Engineers and operators inside one company** who need a credential (database password, API key, cloud access key)
  right now, usually mid-task in a terminal or deploy pipeline: find → reveal or copy → leave.
- **Admins** (IT / platform leads) who onboard people, assign group memberships, reset MFA, impersonate to debug
  access, and review the business log for audits.

## Product Purpose

An on-prem, self-hosted secret manager: a tree of groups holding secrets, with viewer/editor memberships that inherit
down the tree, encrypted secret values, and a tamper-evident business log of every access. Success: people stop pasting
credentials into chat and wikis, and an auditor can answer "who saw this secret, when" with evidence.

## Positioning

Runs entirely inside the company's own infrastructure from one `docker compose up` (no SaaS dependency). Every reveal
and copy is a separately signed log entry in an append-only hash chain that admins can verify.

## Operating Context

Used in a desktop browser alongside a terminal, IDE, cloud consoles and CI dashboards. Sessions are short and
interrupt-driven; keyboard search (`Ctrl+K`) and copy-without-reveal are the hot path. Admin work happens in longer,
deliberate sessions (onboarding, audits).

## Capabilities and Constraints

- Users: email + password, TOTP MFA (multiple named devices, recovery codes, instance-level `MFA_REQUIRED`), invites
  by email, forgot-password flow, admin and user roles, impersonation with a persistent banner.
- Groups: unlimited-depth tree, hidden flag (members-only visibility), viewer/editor memberships managed by admins.
- Secrets: name, description, public value (visible to anyone who can see the secret), encrypted secret value
  (masked; reveal auto-hides after 30 s; copy without reveal), slug permalink, version history.
- Business log: append-only, Ed25519-signed chain, filters, CSV export, verify-chain action.
- i18n: English shipped; selector appears only when more locales exist; manual switch only.
- Light and dark themes (system default, user-switchable).
- Terminology: **group**, **secret**, **public value**, **secret value**, **viewer**, **editor**, **admin**,
  **business log**, **reveal**, **copy**.
- Stack: Laravel for Rust + Inertia v3 + React + TypeScript + Tailwind v4.

## Brand Commitments

- Default name "Secret Manager" with a plain lock/key mark; the name is configurable per installation via `APP_NAME`.
- Look and feel: the category standard for secret managers, executed at the craft level of 1Password / Bitwarden and
  HashiCorp Vault / Doppler: a dark sidebar group tree, a dense secrets table, one blue accent (chosen 2026-12-20,
  replacing the earlier Laravel Cloud–inspired canvas). No third-party branding, logos or names.

## Evidence on Hand

- `SPEC.md` (approved specification, including observed Laravel Cloud design tokens in section 11).
- No real customer data, testimonials or screenshots; demo data comes from the development seeder only.

## Product Principles

1. **Fast to the value, slow to leak it** — finding and copying a secret takes seconds; exposure is always deliberate and logged.
2. **Permissions are legible** — users can always tell why they can or cannot see/edit something (inherited vs direct role).
3. **Evidence over trust** — every sensitive action leaves verifiable proof.
4. **Calm operational UI** — precision and restraint over decoration; dense but scannable.

## Accessibility & Inclusion

WCAG 2.2 AA: full keyboard operation, visible focus, sufficient contrast in both themes, no information conveyed by
colour alone (status dots always paired with text), reduced-motion respected.
