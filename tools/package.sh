#!/bin/sh
# Build the marketplace release zip: dist/logseq-things3-theme-<version>.zip
#
# Files sit at the zip root (package.json next to themes/), which is what the Logseq
# installer expects. Only what a user needs ships: no src/, tests/, tools/ or docs/.
#
# stdout carries exactly one line, the zip path (publish.yml reads it); everything
# else goes to stderr.
set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

NAME=$(node -p 'require("./package.json").name')
VERSION=$(node -p 'require("./package.json").version')
OUT="dist/$NAME-$VERSION.zip"

echo "==> npm test" >&2
npm test >&2

echo "==> node build.mjs" >&2
BEFORE=""
[ -f themes/things3.css ] && BEFORE=$(cksum < themes/things3.css)
node build.mjs >&2

# The tests above ran against the previous build. If the build changed the file,
# test again so the stylesheet that ships is the one that was tested.
if [ "$BEFORE" != "$(cksum < themes/things3.css)" ]; then
  echo "warning: themes/things3.css was stale and has been rebuilt; commit it. Re-running tests." >&2
  npm test >&2
fi

for f in package.json README.md README.zh-CN.md LICENSE CHANGELOG.md themes/things3.css assets/icon.png; do
  [ -f "$f" ] || { echo "error: $f is missing" >&2; exit 1; }
done

FILES="package.json README.md README.zh-CN.md LICENSE CHANGELOG.md themes assets/icon.png"

# Screenshots come later; the README links them, so warn loudly but do not fail.
HAS_SHOTS=no
for f in assets/screenshots/*.png assets/screenshots/*.jpg assets/screenshots/*.jpeg assets/screenshots/*.gif assets/screenshots/*.webp; do
  [ -f "$f" ] && HAS_SHOTS=yes
done
if [ "$HAS_SHOTS" = yes ]; then
  FILES="$FILES assets/screenshots"
else
  echo "warning: assets/screenshots/ has no images; the README and marketplace need at least one" >&2
fi

mkdir -p dist
rm -f "$OUT"
# shellcheck disable=SC2086
zip -q -r "$OUT" $FILES -x '*.DS_Store' -x '*.gitkeep' >&2
echo "$OUT"
