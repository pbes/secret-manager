# Secret Manager — Specification (v1)

On-prem, self-hosted (Docker Compose) web app for a company to store, organise and share secrets
(API keys, credentials) with group-based permissions and a tamper-evident business log.

## 1. Stack

- **Backend:** Laravel for Rust (`laravel-rust`, pinned exact `=0.x.y`, public beta), Axum/Tokio underneath.
  Rust toolchain pinned via `rust-toolchain.toml` (>= 1.99, clippy + rustfmt).
- **Frontend:** Inertia v3 (built into the framework) + **React** + TypeScript + Tailwind v4 + Vite, shadcn/ui-style components.
- **DB:** PostgreSQL. **Mail:** SMTP (Mailpit in dev).
- **Agent tooling:** the framework's generated `AGENTS.md` / `CLAUDE.md` / `.agents/skills/` (Laravel Boost is PHP-only),
  extended with this project's conventions; Impeccable skill installed project-scoped.
- **MFA:** `totp-rs`. **Passwords:** framework bcrypt (cost >= 12).
- **Secret encryption:** framework `Encrypted<T>` columns, `APP_CIPHER=AES-256-GCM`, `APP_KEY` = master key,
  `APP_PREVIOUS_KEYS` for rotation + CLI command to re-encrypt all secrets with the current key.
  Docs warn loudly: lose `APP_KEY` → lose all secrets.

## 2. Users & authentication

- Email + password. No self-registration.
- Two roles: **admin** (everything a user can do + user management, group membership management, impersonation,
  business log) and **user** (secrets within their permissions, own profile: name, password, MFA devices, language).
- **Onboarding:** admin creates user (email, name, role, language) → invite email with expiring set-password link.
- **Forgot password** email flow.
- **MFA (TOTP):**
  - Instance setting `MFA_REQUIRED` (env / docker-compose). When true: mandatory for everyone incl. admins;
    users without a device are forced to enrol at next login. When false: optional opt-in.
  - 1 user → N named devices (e.g. "iPhone", "1Password"); a code from any device is accepted.
  - 10 one-time recovery codes per user.
  - User can remove devices, but not the last one while `MFA_REQUIRED`.
  - Admin "reset MFA" removes all devices + recovery codes → user re-enrols; user is notified by email.
- **Password policy:** min 12 chars, no composition rules.
- **Throttling:** 5 login attempts / 15 min per email+IP; failed logins and lockouts are logged.
- **Sessions:** idle timeout 30 min, absolute max 12 h (both configurable). No MFA step-up for reveals in v1.
- **Admins:** can promote/demote users; nobody can demote/deactivate themselves or the last admin.
  Only admins change a user's email.
- **Deactivation** instead of deletion (log references preserved); deactivating kills the user's sessions.
- **Impersonation:** admins only, cannot impersonate admins; persistent "Impersonating X — Stop" banner;
  cannot change the impersonated user's password/MFA; start/stop logged; every log entry records
  real actor + impersonated user.

## 3. Groups, secrets & permissions

- **Groups:** tree, unlimited depth. Fields: name, description, hidden flag. Names unique among siblings.
  Only admins create root groups.
- **Secrets:** always inside a group (never at root). Fields: name (unique within group), description,
  public value (e.g. username / access key), secret value (encrypted, multiline text), optional slug.
  - IDs are UUIDv7. Slugs globally unique. Permalink `/s/{slug-or-id}` (stable across moves).
  - Every edit keeps the previous encrypted version; editors can view (logged as reveal) and restore old versions.
- **Memberships** (managed by admins only): user ↔ group with role **viewer** or **editor**.
- **Inheritance:** a role applies to the group's whole subtree. Effective role on a node = strongest role assigned on
  that node or any ancestor. (Viewer on A + editor on A.1 → editor only within A.1, viewer elsewhere in A.) No deny.
- **Viewer:** see secret values. **Editor:** viewer + create/edit/delete/move secrets and child groups
  (moving requires editor on both source and target).
- **Visibility:**
  - Not hidden: everyone sees the group, its child structure, secret names, descriptions and public values;
    only members (direct or inherited) can reveal/copy secret values.
  - Hidden: only members (direct or inherited) see it and its subtree. A hidden ancestor of a group/secret the user
    is a member of is shown as a name-only breadcrumb (no other content, no siblings).
  - Admins see and can reveal everything (logged).
- **Reveal / copy UX:** value masked by default. "Reveal" auto-hides after 30 s. "Copy" copies without showing and
  clears the clipboard after 30 s where the browser allows. Two distinct logged events: `secret.revealed`, `secret.copied`.
- **Deletion:** soft delete to trash; admins restore. Group deletable only when empty. Scheduled purge after N days (configurable).
- **Search:** global search over group/secret names, descriptions and public values, permission-filtered.

## 4. Business log

- Append-only (app DB role has no UPDATE/DELETE on the table). Kept forever.
- Entry: actor, impersonated user (nullable), action, target type/id, JSON diff (never secret values), IP, user agent, timestamp.
- Events include: group/secret CRUD + moves, membership changes, `secret.revealed`, `secret.copied`, version views/restores,
  user management, impersonation start/stop, login, failed login, lockout, MFA device add/remove/reset, password changes/resets.
- **Tamper evidence:** one Ed25519 keypair. `signature_n = sign(signature_{n-1} ‖ sha256(canonical(row_n)))`.
  Private key from env (generated by a CLI keygen command; app refuses to boot in prod without it). Writes serialised by a
  Postgres advisory lock, in the same transaction as the business action. Verify via CLI `audit:verify` and an admin UI
  "Verify chain" button reporting the first broken entry. Documented limitation: detects DB-level tampering, not a full
  server compromise (key lives on the same host).
- Admin UI: filters (actor, action, target, date range) + CSV export.

## 5. Internationalisation

- English shipped; one JSON file per locale `lang/{locale}.json`, shared by frontend and backend.
  Language selector shown only when more than one locale file exists. Manual switch only (no browser-language detection).
- Guests: language + change timestamp in localStorage.
- Logged-in users: stored in localStorage and profile (`language`, `language_changed_at`). On login, the newer of
  localStorage vs profile wins and the other is updated to match.
- Emails use the recipient's profile language; an admin picks the language when creating a user (default English).

## 6. Architecture & code-quality rules (enforced)

- **Modular domains:** `identity` (users, auth, MFA, profile, language), `directory` (groups, tree, memberships, permission
  checks), `secrets`, `audit`, `administration` (user management, impersonation), plus `shared`. A domain uses another only
  through its public facade (`mod.rs`). Frontend mirrors this under `resources/js/domains/`. Exact layout adapted to the
  framework's conventions.
- **Single-function actions:** one action per file `domains/<d>/actions/<verb_noun>.rs` exposing exactly one `pub async fn`.
  Controllers are thin: validate → one action → render.
- **Max 20 lines per function** (clippy `too_many_lines`, threshold 20; code lines only).
- **Max 4 parameters** (clippy `too_many_arguments`, threshold 4); above that a parameter object, which must **not** be
  built inline in the call (`do_x(Params { .. })` is rejected — bind it to a variable first).
- Custom `xtask arch` (syn-based) enforces: one pub fn per action file, domain boundaries, no inline struct-literal
  arguments, no `#[allow]` escape hatches for the length/arity lints.
- **Rust style:** rustfmt + clippy `-D warnings` with `pedantic` enabled (short documented allow-list).
- **Frontend:** ESLint strict-type-checked + Prettier + `tsc`; `max-lines-per-function` 20 (incl. components and JSX,
  skipping blanks/comments), `max-params` 4, one component per file, max 150 lines per `.tsx` file, single-responsibility components.
- `cargo audit` + `npm audit` in CI only.

## 7. Tests & gates

- Backend unit + integration tests against real Postgres; frontend component tests; lints; type-check; arch checks —
  all via a single `make check` run inside Docker.
- Playwright end-to-end tests in CI only.
- **Claude Code Stop hook:** runs `make check` (in the running `app` container, else a one-off container; build caches in
  volumes); blocks stopping and surfaces failures until green. Skipped if no source files changed since the last green run.

## 8. Development environment

- `docker compose up` starts PostgreSQL, Mailpit and the app (Rust server + Vite).
- Rust changes → automatic rebuild/restart (`laravel dev` or equivalent) + browser refresh; frontend changes → Vite HMR.
  No manual restarts.
- Migrations run automatically on startup. Dev seeder: demo users, group tree and secrets.
- CLI command to create the first admin (interactive password prompt).

## 9. Production

- Multi-stage production `Dockerfile` (static release binary + built assets) and `docker-compose.prod.yml`.
- `.env.example` with every variable; optional ones commented out with their defaults.
- Migrations run automatically on startup; no seeding in prod (first admin via CLI).
- App serves plain HTTP behind the customer's reverse proxy; a commented-out nginx service + config is included.
- Docs: install, upgrade, `pg_dump` backup recipe, `APP_KEY` and audit signing key backup warnings, key rotation.

## 10. CI (GitHub Actions)

- On every push (any branch or tag) and PR: `make check` + Playwright e2e + `cargo audit` / `npm audit`.
- Code coverage (Rust and frontend) is logged to the job output, never enforced.
- Docker image to Docker Hub (`pbes/secret-manager`): `:<tag>` built and pushed automatically on version tags; `:latest` only from a manual run (`workflow_dispatch`) on `master`; a manual run on any other branch builds without pushing. amd64 always; arm64 on tags only. Credentials: variable `DOCKER_HUB_USER` and secret `DOCKER_HUB_ACCESS_TOKEN` in the `Docker Hub` environment, which only `master` and release tags may use.

## 11. UI / design — inspired by Laravel Cloud (own name and logo, no Laravel branding)

Observed from the Laravel Cloud app:

- **Typography:** Inter; 14 px base, 13 px labels/values, 20 px page title, 16 px section titles; weights 400/500 only.
- **Palette (light):** neutral slate scale — text `#1C2024`, secondary `#60646C`, muted `#8B8D98`, panel `#FCFCFD`,
  borders `#E6E7E9`, cards white. Primary action blue `#005CEC`; "create" buttons solid black with white text;
  success green `#208368` with a dot indicator. Pastel letter-avatars (rounded squares) for entities.
- **Shape:** 6 px buttons/inputs, 8 px cards, 12 px zones; thin borders, no heavy shadows.
- **Layout:** top bar = logo + breadcrumb switchers with chevrons (org / app / env → for us: group path) + `Ctrl+K` search +
  avatar; second row = tab nav with underline for the active tab; content sits in a large rounded, lightly tinted inset panel
  with a centred column (~950 px).
- **Canvas pattern:** dotted-grid background; translucent grey **zones** with small labels containing white **cards**;
  card header = icon + title (500) + muted subtitle; rows = icon + muted label left, value right, status with coloured dot.
  → Group page: child groups as zones, secrets as cards (public value, description, masked secret with reveal/copy).
- **Tables:** muted header row with sort indicators, compact rows, row action `…` menu.
- **Empty states:** dotted-grid illustration with a centred icon, title, one-line muted explanation.
- Laravel Cloud is light-only; we add a dark theme derived from the dark slate scale, system default, user-switchable.

## 12. Out of scope for v1 (planned v2)

- Machine access: service accounts as group members with expiring, revocable tokens; read-only REST endpoint;
  small CLI (`sm get <slug>`, `sm run -- <cmd>`); API reads logged like reveals. v1 models the log's actor as a
  "principal" so service accounts slot in later.
- File attachments, multi-field secrets, editor-managed memberships, MFA step-up for reveals.
