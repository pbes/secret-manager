# Secret Manager

A self-hosted place for a team's passwords, API keys and other secrets. Secrets live in a tree of groups, people see only the groups they are members of, and every reveal, copy and change is written to a tamper-evident business log.

New here? [WHAT-IS-THIS.md](WHAT-IS-THIS.md) is the illustrated tour.

- **Groups and access**: a tree of groups with viewer/editor memberships inherited downward, plus hidden groups only members know exist.
- **Secrets**: an encrypted multi-line value, a public value, an optional slug and permalink (`/s/{slug}`), and full version history with restore, and an optional expiry date. The creator is emailed `SECRET_EXPIRY_NOTICE_DAYS` (default 14) days before it and again on the day.
- **Safe handling**: revealed values hide again after 30 s. Copy puts the value on the clipboard without showing it and clears the clipboard after 30 s.
- **Accounts**: invitations by email, password reset, TOTP two-factor with several devices and recovery codes (can be made mandatory), admin and user roles, and impersonation for admins.
- **Business log**: append-only, kept forever and chained with Ed25519 signatures. It can be verified from the UI or the CLI and exported as CSV.
- **Trash**: deleted groups and secrets can be restored by admins until they are purged automatically.
- **Light and dark themes**, and translations from `lang/*.json`.

Built with [Laravel for Rust](https://laravel.com/rust/docs) 0.4, Inertia v3, React, TypeScript and Tailwind v4, on PostgreSQL.

---

## Development

Requirements: Docker with Compose.

```shell
docker compose up
```

| What | Where |
| --- | --- |
| App (hot reload for Rust and React) | http://localhost:8000 |
| Mailpit (outgoing mail) | http://localhost:8025 |
| PostgreSQL | `localhost:54320`, user `postgres`, password `password` |

On first start the container installs npm packages and creates `.env` with fresh development keys. It then runs the migrations and seeds demo data (idempotent). The demo accounts are `admin@example.com`, `editor@example.com` and `viewer@example.com`. Their password is in `database/seeders/mod.rs`.

Create your own admin:

```shell
docker compose exec app cargo run -- user:create-admin --email you@example.com --name "Your Name"
```

### Commands

| Command | Purpose |
| --- | --- |
| `make check` | Every gate inside Docker: rustfmt, clippy (pedantic, `-D warnings`), architecture rules, backend tests against Postgres, oxfmt/oxlint, TypeScript, frontend tests |
| `make check-local` | The same gates with local toolchains (needs Rust, Node and the compose Postgres) |
| `make fix` | Apply rustfmt and oxfmt and fix lint issues where possible |
| `make e2e` | Playwright end-to-end tests in `e2e/` against a migrated, seeded database. Reuses an app already on port 8000, otherwise starts `target/debug/secret-manager` (run `cargo build` and `npm run build` first) |
| `make coverage` | Print Rust and frontend line coverage. Informational only, never fails. Needs `cargo-llvm-cov` (`cargo install cargo-llvm-cov` and `rustup component add llvm-tools-preview`) |
| `cargo run -- <command>` | App CLI, for example `route:list`, `migrate`, `audit:verify` |

### Code rules

These rules are enforced by `make check` (and by the Claude Code Stop hook in `.claude/settings.json`, which runs it before an agent may finish):

- **Domains**: code lives in `src/domains/<domain>/` (identity, directory, secrets, administration, audit) and `resources/js/domains/<domain>/`. Domains talk to each other only through their `mod.rs` or `index.ts` facade. `src/shared` and `resources/js/shared` never import a domain.
- **Actions**: each file in `actions/` holds exactly one `pub async fn execute`.
- **Functions** have at most 20 lines and 4 parameters, in Rust (clippy) and TypeScript (oxlint, JSX included). When more inputs are needed, pass a named parameter struct built in its own statement, never one constructed inline in the call. Migrations are exempt from the length limit.
- **Frontend**: one component per `.tsx` file, at most 150 lines per file, and no lint-disable comments.
- **No magic values**: meaningful numbers and shared strings get a named constant (oxlint `no-magic-numbers` on the frontend). URLs come from `resources/js/shared/routes.ts`, business-log actions from `audit::action`, and HTTP statuses from `StatusCode`.
- The architecture checker lives in `tools/arch-check` (`cargo run -p arch-check`).

### Testing the CI workflow locally

[act](https://nektosact.com) runs `.github/workflows/ci.yml` in Docker the way GitHub Actions would. That's handy before pushing a workflow change.

Install it with one of:

```shell
brew install act                          # macOS / Linuxbrew
gh extension install https://github.com/nektos/gh-act   # as `gh act`
curl --proto '=https' --tlsv1.2 -sSf https://raw.githubusercontent.com/nektos/act/master/install.sh | sudo bash   # Linux, installs to ./bin
```

On first start act asks for a default runner image. Choose **Medium** (`catthehacker/ubuntu:act-latest`), which has the tools the workflow expects.

Simulate a push to `master`, one job at a time:

```shell
act push --list                       # show the jobs a push would run
act push -j check                     # tests, lints, architecture, audits
act push -j e2e --artifact-server-path /tmp/act-artifacts   # Playwright; the path stores the report on failure
```

- **Pin the runner image** with `-P ubuntu-latest=catthehacker/ubuntu:act-latest` if you skipped the prompt.
- **Apple Silicon:** add `--container-architecture linux/amd64`.
- **Dry run:** `act push -n` shows the plan without running anything.
- **The `image` job runs only on tags and manual runs, and pushes to Docker Hub for real on tags and `master`.** Skip it locally. To try it anyway, pass credentials you are allowed to push with: `act workflow_dispatch -j image --var DOCKER_HUB_USER=<user> -s DOCKER_HUB_ACCESS_TOKEN=<token>`.
- **Tag builds:** to simulate a tag push (multi-arch image), write an event file such as `{"ref": "refs/tags/v1.0.0"}` and pass it with `-e event.json`.

---

## Production

CI publishes the image to Docker Hub as [`pbes/secret-manager`](https://hub.docker.com/r/pbes/secret-manager): `:<tag>` automatically for every version tag such as `0.1.1` or `v0.1.1` (amd64 and arm64, each built on a native runner), and `:latest` (amd64) only when you run the CI workflow manually on `master` (**Actions → CI → Run workflow**). A manual run on any other branch builds the image without pushing it. `docker-compose.prod.yml` uses `pbes/secret-manager:latest` unless `IMAGE` is set in `.env`.

### Publishing `:latest` from `master`

1. On GitHub, open **Actions** and pick **CI** in the sidebar.
2. Click **Run workflow** (top right of the run list), leave **Use workflow from** on `master`, and confirm with **Run workflow**.

Or from the terminal:

```shell
gh workflow run CI --ref master
gh run watch          # pick the run to follow it live
```

The run goes through tests, lints and Playwright first, then builds the amd64 image and pushes it as `:latest`. With required reviewers on the **Docker Hub** environment, it waits for your approval twice: once before the image build and once before the manifest job. To build a branch image without pushing it, pick that branch in **Use workflow from**, or run `gh workflow run CI --ref <branch>`.

### Docker Hub credentials for CI

The `image` and `image-manifest` jobs log in with two settings of the **Docker Hub** environment (**Settings → Environments → Docker Hub**). Under *Deployment branches and tags*, allow only the branch `master` and the tags `v*` and `[0-9]*.[0-9]*.[0-9]*`, so no other ref can read the token.

| Name | Kind | Value |
| --- | --- | --- |
| `DOCKER_HUB_USER` | Environment variable | The Docker Hub account that owns the repository (`pbes`) |
| `DOCKER_HUB_ACCESS_TOKEN` | Environment secret | A Docker Hub personal access token with *Read & Write* scope (Docker Hub → Account settings → Personal access tokens) |

The token is a secret, so GitHub masks it in logs and never shows it again. The user name is a plain variable, so it stays readable in the logs.

### Install

1. Copy `docker-compose.prod.yml` and `.env.example` to the server. Rename the latter to `.env`. To pin a release, set `IMAGE` (for example `pbes/secret-manager:v1.0.0`); otherwise `:latest` is used.
2. Fill in the required values in `.env`: `APP_URL`, `DB_PASSWORD`, the mail settings, and the two keys:

   ```shell
   docker compose -f docker-compose.prod.yml run --rm --no-deps app secret-manager key:generate --show
   docker compose -f docker-compose.prod.yml run --rm --no-deps app secret-manager audit:keygen
   ```

   Paste the outputs into `APP_KEY` and `AUDIT_SIGNING_KEY`.
3. Start the stack. Migrations run automatically every time the app container starts:

   ```shell
   docker compose -f docker-compose.prod.yml up -d
   ```

4. Create the first administrator (you are prompted for the password):

   ```shell
   docker compose -f docker-compose.prod.yml exec app secret-manager user:create-admin --email you@example.com --name "Your Name"
   ```

5. Put TLS in front of it. The app listens on `127.0.0.1:8000`. Either use your existing reverse proxy, or uncomment the `nginx` service in `docker-compose.prod.yml` and adapt `docker/prod/nginx.conf`. Then set `TRUSTED_PROXIES` so client IPs in the business log are correct.

The `scheduler` service runs scheduled tasks every minute, including the nightly trash purge at 03:00 and the expiry emails at 07:00 (UTC). Health checks use `GET /up`.

### Keys: read this before going live

> [!WARNING]
> **`APP_KEY` encrypts every secret value and authenticator seed.** If you lose it, the data cannot be recovered, even from a database backup. Store it in your password vault, separate from the database backups. Never change it in place; rotate it as described below.

> [!WARNING]
> **`AUDIT_SIGNING_KEY` signs the business log chain.** In production the app refuses to start without it. Anyone holding it could forge log entries, so keep it as secret as `APP_KEY`. If you lose it, the existing log can no longer be verified against the key you used.

### Upgrade

```shell
# set IMAGE in .env to the new tag, then:
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

Migrations are forward-only and run when the new app container starts. Take a backup first.

### Backup and restore

Back up the database and keep a separate copy of `.env`, because the keys are in it:

```shell
docker compose -f docker-compose.prod.yml exec -T postgres \
  pg_dump -U secret_manager -Fc secret_manager > secret-manager-$(date +%F).dump
```

Restore into an empty database:

```shell
docker compose -f docker-compose.prod.yml stop app scheduler
docker compose -f docker-compose.prod.yml exec -T postgres \
  pg_restore -U secret_manager -d secret_manager --clean --if-exists < secret-manager-2026-01-01.dump
docker compose -f docker-compose.prod.yml start app scheduler
```

After a restore, run `secret-manager audit:verify` to confirm the business log chain is intact.

### Rotating `APP_KEY`

1. Copy the current `APP_KEY` into `APP_PREVIOUS_KEYS` (comma separated if there are several).
2. Generate a new key with `secret-manager key:generate --show`, put it in `APP_KEY`, and restart. Old values still decrypt with the previous key, and new writes use the new one.
3. Re-encrypt everything with the new key:

   ```shell
   docker compose -f docker-compose.prod.yml exec app secret-manager secrets:reencrypt
   ```

4. Remove the old key from `APP_PREVIOUS_KEYS` and restart.

Do not change `APP_CIPHER` on an existing installation, because existing data then becomes unreadable.

### Useful CLI commands

| Command | Purpose |
| --- | --- |
| `secret-manager user:create-admin` | Create an administrator |
| `secret-manager audit:verify` | Verify every hash and signature in the business log (exit code 1 if broken) |
| `secret-manager audit:keygen` | Print a new `AUDIT_SIGNING_KEY` |
| `secret-manager secrets:reencrypt` | Re-encrypt values still using a key from `APP_PREVIOUS_KEYS` |
| `secret-manager secrets:notify-expiry` | Email creators of secrets that expire soon or have expired (also runs daily at 07:00) |
| `secret-manager schedule:run` | Run due scheduled tasks (the `scheduler` service does this) |

Run them with `docker compose -f docker-compose.prod.yml exec app …`.

---

## License

Secret Manager is open source under the [MIT License](LICENSE.md). Copyright (c) 2026 Peter Bessenyei.

### Terms and conditions

- **Provided as is.** The software is distributed "as is", without warranty of any kind, express or implied.
- **Use at your own risk.** You are solely responsible for how you install, configure, secure, back up and use it, and for deciding whether it suits your purpose.
- **No liability.** The authors and copyright holders accept no liability for any damage arising from the software or its use, including data loss, leaked secrets, security incidents and downtime.

These points explain the warranty disclaimer and limitation of liability in the [MIT License](LICENSE.md) in plain language. They add no restrictions to it, and the license text prevails.
