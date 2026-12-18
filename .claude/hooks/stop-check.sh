#!/usr/bin/env bash
# Stop hook: Claude may only finish when every test and style gate is green.
# Exit 2 blocks the stop and feeds the failing output back to Claude.
# Skips the run when no source file changed since the last green run.
set -uo pipefail

cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0

marker=.claude/.last-green
log=.claude/.last-check.log
watched=(src tests tools/arch-check/src database resources lang Cargo.toml Cargo.lock clippy.toml rustfmt.toml
    package.json package-lock.json vite.config.ts tsconfig.json Makefile)

is_green() {
    [[ -f "$marker" ]] && [[ -z "$(find "${watched[@]}" -newer "$marker" -type f -print -quit 2>/dev/null)" ]]
}
is_green && exit 0

# One check at a time: concurrent runs share the build cache and the test databases and stall each other.
# A run that waited for the lock re-checks first, since the run it waited for may have turned green.
exec 9>.claude/.check.lock
flock 9
is_green && exit 0

# Docker is the reference environment; fall back to local toolchains when the daemon is unreachable.
target=check
if ! docker compose version >/dev/null 2>&1 || ! docker info >/dev/null 2>&1; then
    target=check-local
fi

started=$(mktemp .claude/.check-XXXXXX)
if make "$target" >"$log" 2>&1; then
    mv "$started" "$marker"
    exit 0
fi
rm -f "$started"

{
    echo "make $target failed. Fix every failure below before stopping (full log: $log)."
    echo
    tail -n 80 "$log"
} >&2
exit 2
