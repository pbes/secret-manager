# `make check` runs every gate inside the dev container (Postgres from compose.yaml).
# `make check-local` runs the same gates with the toolchains on this machine.
.PHONY: check check-local check-rust check-frontend coverage fix up down e2e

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

# Logs line coverage to stdout and never fails: there are no thresholds, and the leading `-` keeps going on test failures.
coverage:
	-cargo llvm-cov --summary-only --quiet --no-fail-fast --ignore-filename-regex '^.*/(tests|tools)/'
	-npx vp test run --coverage

fix:
	cargo fmt
	npx vp check --fix

up:
	$(COMPOSE) up

down:
	$(COMPOSE) down

e2e:
	npx playwright test
