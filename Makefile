# `make check` runs every gate inside the dev container (Postgres from compose.yaml).
# `make check-local` runs the same gates with the toolchains on this machine.
.PHONY: check check-local check-rust check-frontend fix up down e2e

COMPOSE ?= docker compose

check:
	$(COMPOSE) run --rm -T -e SKIP_BOOTSTRAP=1 app make check-local

check-local: check-rust check-frontend

check-rust:
	cargo fmt --check
	cargo clippy --all-targets --quiet -- -D warnings
	cargo run --quiet -p arch-check
	cargo test --quiet --no-fail-fast

check-frontend:
	npx vp check
	npx tsc --noEmit
	npx vp test run

fix:
	cargo fmt
	npx vp check --fix

up:
	$(COMPOSE) up

down:
	$(COMPOSE) down

e2e:
	npx playwright test
