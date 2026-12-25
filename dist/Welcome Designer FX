#!/bin/sh
# Local companion only. Uses the user's installed JavaFX runtime, read-only.
set -eu
product=Designer
here=$(CDPATH= cd -- "$(dirname "$0")" && pwd)
libs=${FLIB:-${FILETOPIA_904:-"$HOME/.local/share/filetopiafx/versions/904"}/lib}
runtime=${FXJAVA:-}
if [ -z "$runtime" ]; then
  for java in "$HOME"/.local/opt/filetopiafx/builds/*/FiletopiaFX/lib/runtime/bin/java; do
    if [ -x "$java" ]; then runtime="$java"; fi
  done
fi
if [ ! -x "$runtime" ] || [ ! -d "$libs" ]; then
  echo "Set FXJAVA to the Filetopia Java executable and FLIB to its library directory." >&2
  exit 1
fi
exec "$runtime" --enable-native-access=ALL-UNNAMED -cp "$here/welcome-fx.jar:$libs/*" StudioWindow "$product"
