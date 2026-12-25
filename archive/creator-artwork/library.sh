#!/bin/sh
set -eu
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  PATH="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin:$PATH"
  command -v node >/dev/null || { echo 'Node.js is required to rebuild the apps.' >&2; exit 1; }
fi
exec node ../library.cjs "$(basename "$PWD")" "$@"
