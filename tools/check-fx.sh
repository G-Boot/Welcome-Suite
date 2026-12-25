#!/bin/sh
# Compare the compiled classes without depending on ZIP timestamps or JDK vendor tags.
set -eu
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp -R fx "$work/"
sh "$work/fx/build.sh"
for file in 'Welcome Creator FX' 'Welcome Designer FX'; do
  cmp "dist/$file" "$work/dist/$file"
  test -x "dist/$file"
done
for build in shipped rebuilt; do
  file="$PWD/dist/welcome-fx.jar"
  if [ "$build" = rebuilt ]; then file="$work/dist/welcome-fx.jar"; fi
  mkdir "$work/$build"
  (cd "$work/$build" && jar xf "$file")
  grep -q '^Main-Class: StudioWindow[[:space:]]*$' "$work/$build/META-INF/MANIFEST.MF"
done
diff -qr -x META-INF "$work/shipped" "$work/rebuilt"
