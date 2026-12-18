#!/bin/sh
# Applies pending migrations before serving; other commands (scheduler, CLI) run as given.
set -eu

if [ "$#" -eq 1 ] && [ "$1" = "secret-manager" ] && [ "${SKIP_MIGRATIONS:-0}" != "1" ]; then
    secret-manager migrate --force
fi

exec "$@"
