#!/usr/bin/env bash
set -euo pipefail
if [ -f .env ]; then export $(grep -v '^#' .env | xargs); fi
if [ ! -d node_modules ]; then npm i; fi
( node scripts/mock-api.js & )
sleep 1
echo "✅ Mock API running on port ${MOCK_API_PORT:-5174}"
npx expo start --web --clear
