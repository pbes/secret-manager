#!/usr/bin/env bash
# Prepares dependencies, keys and the database, then runs the given command (default: npm run dev).
set -euo pipefail

lock_hash="$(sha256sum package-lock.json | cut -d' ' -f1)"
marker="node_modules/.installed-${lock_hash}"
if [[ ! -f "$marker" ]]; then
    echo "Installing npm dependencies..."
    npm ci --no-audit --no-fund
    touch "$marker"
fi

# A fresh clone has no .env: start from the example and fill in development keys.
if [[ ! -f .env ]]; then
    cp .env.example .env
fi
if grep -qE '^APP_KEY=$' .env; then
    echo "Generating APP_KEY..."
    cargo run --quiet -- key:generate --force
fi
if grep -qE '^AUDIT_SIGNING_KEY=$' .env; then
    echo "Generating AUDIT_SIGNING_KEY..."
    key="$(cargo run --quiet -- audit:keygen)"
    sed -i "s|^AUDIT_SIGNING_KEY=$|AUDIT_SIGNING_KEY=${key}|" .env
fi

if [[ "${SKIP_BOOTSTRAP:-0}" != "1" ]]; then
    echo "Running migrations..."
    cargo run --quiet -- migrate --force
    echo "Seeding (idempotent)..."
    cargo run --quiet -- db:seed --force
fi

exec "$@"
