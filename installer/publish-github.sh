#!/usr/bin/env bash
# Run this ONCE to publish the repo and trigger CI builds for all platforms.
# Pre-requisite: gh auth login  (run once, then re-run this script)
set -e

REPO="kdanhudds/notium"
VERSION="${1:-1.0.0}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo " Notium Suite — GitHub Publish"
echo " Repo:    https://github.com/$REPO"
echo " Version: v$VERSION"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 1. Create the repo (skip if it already exists)
if gh repo view "$REPO" &>/dev/null; then
  echo "✓ Repo already exists — skipping creation"
  cd "$ROOT"
  git remote set-url origin "https://github.com/$REPO.git" 2>/dev/null || \
    git remote add origin "https://github.com/$REPO.git"
else
  echo "📦 Creating repository $REPO..."
  gh repo create "$REPO" \
    --public \
    --description "Notium Suite — a clean text editor and programmer's code editor, by @kdanhudds" \
    --source "$ROOT" \
    --remote origin
fi

# 2. Push all commits
echo "⬆  Pushing commits to GitHub..."
cd "$ROOT" && git push -u origin main

# 3. Tag the release (this triggers GitHub Actions to build all installers)
echo "🏷  Tagging v$VERSION..."
git tag -a "v$VERSION" -m "Notium Suite v$VERSION" 2>/dev/null || \
  echo "  (tag already exists — pushing anyway)"
git push origin "v$VERSION" 2>/dev/null || true

echo ""
echo "✅ Done! GitHub Actions is now building installers for:"
echo "   • macOS arm64 + x64 (DMG)"
echo "   • Windows x64 + ia32 (NSIS .exe)"
echo ""
echo "Track the build: https://github.com/$REPO/actions"
echo "Release will appear at: https://github.com/$REPO/releases/tag/v$VERSION"
echo ""
echo "Mac DMGs built locally are already in:"
echo "   apps/notium/dist/*.dmg"
echo "   apps/notium-code/dist/*.dmg"
