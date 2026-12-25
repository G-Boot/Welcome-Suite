#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p dist
classes=$(mktemp -d)
trap 'rm -rf "$classes"' EXIT
compiler=${JAVAC:-javac}
archiver=${JAR:-$(dirname "$(command -v "$compiler")")/jar}
"$compiler" --release 17 -d "$classes" fx/StudioClipboard.java fx/StudioWindow.java
"$archiver" --create --file dist/welcome-fx.jar --main-class StudioWindow -C "$classes" .
for product in Creator Designer; do
  launcher="dist/Welcome $product FX"
  sed "s/^product=.*/product=$product/" fx/launch.sh > "$launcher"
  chmod +x "$launcher"
done
