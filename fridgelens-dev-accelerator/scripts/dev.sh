#!/usr/bin/env bash
set -euo pipefail
# Load env
if [ -f .env ]; then export $(grep -v '^#' .env | xargs); fi

# Install deps on first run
if [ ! -d node_modules ]; then
  npm i
fi

# Start mock API and Expo (web) concurrently in Replit
# Replit has limited TTY; use web mode for quick iteration
( node scripts/mock-api.js & )

# Wait for mock API
sleep 1
echo "✅ Mock API running on port ${MOCK_API_PORT:-5174}"

# Start Expo in web mode to preview UI
npx expo start --web --clear
