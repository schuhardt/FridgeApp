
# FridgeLens Dev Accelerator (Replit / Local)

This pack gives you **one-command dev** in Replit or locally, with a **mock API**, CI, linting, formatting, and strict TypeScript.

## Quick Start — Replit
1. Create a new **Node.js** Repl.
2. Upload this folder or the zip, or `git clone` your repo.
3. Add a `.env` (copy `.env.example`). Example:
   ```
   FIREBASE_API_KEY=dummy
   FIREBASE_PROJECT_ID=dummy
   MOCK_API_PORT=5174
   ```
4. Click **Run**. This starts:
   - Mock API on port `5174`
   - Expo (web preview) — open the webview tab

> Use web preview for fast UI iteration. For real devices, run locally and scan the QR with Expo Go.

## Local Dev
```bash
npm i
npm run mock   # optional: mock API only
npm run web    # expo web
npm run dev    # metro + choose device (if you have simulators)
```

## How to integrate with the main app
- Copy **scripts/**, **.replit**, **replit.nix**, and **package.json** scripts into your FridgeLens project.
- Keep **scripts/mock-api.js** for UPC/nutrients/recipes while Firebase/APIs are not ready.
- Point your app’s data layer to the mock endpoints during development.

## Testing & Quality
- `npm run lint` / `format` / `typecheck` / `test`
- GitHub Actions runs `npm run ci` on PRs.

## Next Up
- Replace mock API with Firebase Functions or your real endpoints.
- Add Storybook (optional) for isolated component dev.
- Add E2E tests (Playwright for web or Detox for native).

