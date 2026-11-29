#!/usr/bin/env bash
set -euo pipefail
repo_dir="$(cd "$(dirname "$0")/.." && pwd)"
stage="$(mktemp -d)"
trap 'rm -rf -- "$stage"' EXIT
mkdir "$stage/public"
cd "$repo_dir"
for input in *.html assets css demo feedback js releases sitemap.xml; do
    cp -R "$input" "$stage/public/"
done
for locale in de-de en-gb es-es es-mx fr-fr ja ko pt-br ru th vi zh-hans zh-hant; do
    cp -R "$locale" "$stage/public/"
done
cp website/wrangler.jsonc website/worker.mjs "$stage/"
# Render the public changelog from the same source that the release process updates.
uv run --with markdown-it-py python website/render-history.py "$stage/public/CHANGELOG.html"
"${WRANGLER_BIN:-wrangler}" deploy --config "$stage/wrangler.jsonc" "$@"
