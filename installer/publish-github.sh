#!/usr/bin/env bash
# Run this once to push the repo and create a GitHub release with the installers.
# Requires: gh CLI authenticated  →  run `gh auth login` first if needed.
set -e

REPO="kdanhudds/notium"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "📦 Creating GitHub repository..."
gh repo create "$REPO" \
  --public \
  --description "Notium Suite — a clean text editor and programmer's code editor" \
  --source "$ROOT" \
  --remote origin \
  --push

echo "🏷  Creating release v1.0.0..."
gh release create v1.0.0 \
  --repo "$REPO" \
  --title "Notium Suite v1.0.0" \
  --notes "## Notium Suite v1.0.0

Initial release of the Notium Suite by **@kdanhudds**.

### Notium — Clean Text Editor
A fast, minimal text editor for everyday use.
- Tabs, syntax highlighting (17+ languages), find & replace
- 6 built-in themes, JSON theme sharing
- Word highlight, right-click context menus, tab drag-to-reorder
- Session restore, auto-save, command palette, zen mode

### Notium Code — Programmer's Editor
Everything in Notium, plus:
- File tree sidebar with folder navigation
- Git gutter (add/modify/delete line indicators)
- Integrated terminal (Ctrl+\`)
- Breadcrumb navigation bar
- Column rulers at 80 & 120 chars
- Git branch in status bar

### Downloads
| File | Platform | Architecture |
|------|----------|--------------|
| \`Notium-1.0.0-arm64.dmg\` | macOS | Apple Silicon |
| \`Notium-1.0.0.dmg\` | macOS | Intel |
| \`Notium Code-1.0.0-arm64.dmg\` | macOS | Apple Silicon |
| \`Notium Code-1.0.0.dmg\` | macOS | Intel |

> Windows installers: clone the repo and run \`installer/build-suite.ps1\` on Windows." \
  "$ROOT/apps/notium/dist/Notium-1.0.0-arm64.dmg" \
  "$ROOT/apps/notium/dist/Notium-1.0.0.dmg" \
  "$ROOT/apps/notium-code/dist/Notium Code-1.0.0-arm64.dmg" \
  "$ROOT/apps/notium-code/dist/Notium Code-1.0.0.dmg"

echo ""
echo "✅ Done! View at: https://github.com/$REPO"
echo "   Release: https://github.com/$REPO/releases/tag/v1.0.0"
