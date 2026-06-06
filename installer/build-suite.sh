#!/usr/bin/env bash
# Notium Suite — build both apps for macOS
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "🔨 Building Notium..."
cd "$ROOT/apps/notium"
npm install
npm run build

echo "🔨 Building Notium Code..."
cd "$ROOT/apps/notium-code"
npm install
npm run build

echo ""
echo "✅ Build complete!"
echo "   Notium:      $ROOT/apps/notium/dist/"
echo "   Notium Code: $ROOT/apps/notium-code/dist/"
