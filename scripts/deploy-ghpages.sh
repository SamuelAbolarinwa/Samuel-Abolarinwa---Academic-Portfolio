#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/SamuelAbolarinwa/SamuelAbolarinwa.github.io.git"
BRANCH="main"

if [ ! -d "dist" ]; then
  echo "Error: dist/ directory not found. Run 'pnpm run build' first."
  exit 1
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cp -R dist/. "$TMP_DIR/"
touch "$TMP_DIR/.nojekyll"

git -C "$TMP_DIR" init -b "$BRANCH" >/dev/null
git -C "$TMP_DIR" add -A
git -C "$TMP_DIR" commit -m "chore(deploy): publish production build to SamuelAbolarinwa.github.io" >/dev/null
git -C "$TMP_DIR" push --force "$REPO_URL" "$BRANCH"

echo "Deployed dist/ to $REPO_URL ($BRANCH)"

