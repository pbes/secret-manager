# Laravel for Rust Application

This is a full-stack Laravel for Rust application with an Inertia + React + TypeScript + Tailwind frontend.

## Project Layout

- `src/app.rs` — Application configuration (`Application::configure()`), migrations, auth, routing, and middleware.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`).
- `src/http/handlers/` — Request handlers organized by resource.
- `src/http/middleware/` — Application middleware (including `HandleInertiaRequests`).
- `src/models/` — Database models and factories.
- `src/config/` — Application configuration structs.
- `src/console/` — Console commands.
- `src/events/` & `src/listeners/` — Application events and listeners.
- `database/migrations/` — Database migrations.
- `resources/js/pages/` — Inertia React page components.
- `tests/` — Feature and direct component tests (`#[laravel::test]`).

## Commands

- Run tests: `cargo test` (filter by name, e.g. `cargo test posts`)
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel list`, `laravel migrate`), or `cargo run -- <command>` if the `laravel` CLI is not installed
- Lint Rust: `cargo clippy --all-targets`
- Format Rust: `cargo fmt`
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR)

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious *why*, never to narrate what the code does.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, `app.post`, etc.) with subsystem fakes (`queue::fake`, `mail::fake`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Verify changes with real tests rather than throwaway scripts, and do not test framework behavior itself.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + React + TypeScript pages, forms, shared props, and Vite Plus assets.
- `upgrading-laravel-rust` — Upgrading `laravel-rust` to the latest release and applying applicable changes from the bundled `docs/upgrade.md`.

## Secret Manager Conventions

`SPEC.md` is the product contract and `PRODUCT.md` the design brief. `make check` is the gate: a Stop hook (`.claude/settings.json`) runs it and blocks finishing until it is green, so run `make check-local` yourself before you stop.

### Backend

- Code lives in `src/domains/<domain>/` (identity, directory, secrets, administration, audit). Each domain exposes its public surface through `mod.rs`, and other domains import only from that facade. `src/shared/` stays domain-free.
- Each file in `actions/` holds one `pub async fn execute`. When an action needs more than 4 inputs, it takes a named parameter struct that the caller builds in its own `let` statement before the call (`arch-check` rejects a struct literal written inside the call).
- Functions stay at 20 lines or fewer and take at most 4 parameters (clippy enforces this). Split them into well-named helpers. Migrations are exempt.
- Write user-visible changes to the business log via `audit::record_event`, naming the action and target with `audit::action::*` and `audit::target_kind::*`. Secret values never go into `changes`.
- No magic numbers or strings: give limits, durations, sizes and shared keys a named `const` in the module that owns the concept, and use `StatusCode::*` instead of numeric HTTP statuses. Literal counts inside `#[validate(..)]` are the one exception, because the macro accepts only integer literals.

### Frontend

- `resources/js/pages/<domain>/` holds Inertia pages, `resources/js/domains/<domain>/components/` holds their parts (exported through the domain's `index.ts`), and `resources/js/shared/` holds the layout, UI kit and i18n.
- One component per `.tsx`, at most 150 lines per file, and functions (JSX included) at 20 lines or fewer. Keep components small by building props objects and class constants first, and by composing `shared/ui` pieces (`FormPanel`, `InlineForm`, `FieldList`, `ActionLink`, `IconButton`, `DataTable`).
- Fix lint findings at their cause: `arch-check` rejects lint-disable comments.
- Every `t('…')` key needs an entry in `lang/en.json`. A vitest checks literal keys.
- URLs come from `shared/routes.ts` and time units from `shared/time.ts`. Other meaningful numbers get a named constant, which oxlint's `no-magic-numbers` enforces (it is off in tests).
- Inertia props keep the backend's snake_case.

### Testing gotchas (laravel-rust 0.4)

- `acting_as` skips the user provider. To test deactivation or session expiry, log in for real and reuse the cookies with `with_cookies_from`.
- Assert Inertia flash values with `.follow_redirects().await.assert_inertia().has_flash(..)`.
- `assert_inertia().component(..)` needs the page file to exist under `resources/js/pages/`.
- `laravel::now()` returns a `ZonedDateTime`. Use `.timestamp()` when you need a `Timestamp`, and compare stored times with `.as_second()`.
