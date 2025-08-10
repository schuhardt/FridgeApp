
# FridgeLens — Replit Ready Repo

A streamlined, **mock-first** development setup for building the FridgeLens app (Expo + React Native) directly in **Replit** or locally.

## Quick Start (Replit)
1. Create a **Node.js** Repl.
2. Upload this folder (or unzip the archive).
3. Create `.env` from `.env.example`:
   ```
   FIREBASE_API_KEY=dummy
   FIREBASE_PROJECT_ID=dummy
   MOCK_API_PORT=5174
   USE_MOCK=true
   ```
4. Click **Run** → starts Mock API and Expo Web preview.

> Use web preview for fast iteration. Connect a device later when ready.

## Local Dev
```bash
npm i
npm run mock     # mock API only
npm run web      # Expo (web)
# or full dev server:
npm run dev
```

## Toggle mock vs real services
Edit `src/lib/config.ts`:
```ts
export const USE_MOCK = true; // set false when wiring Firebase/real APIs
```
Mock endpoints live at `scripts/mock-api.js`.

## Where to code features
- **Pantry**: `src/services/pantryService.ts` (CRUD; currently in-memory mock)
- **Recipes**: `src/services/recipesService.ts` (pulls from mock API)
- **Shelf-life**: `src/utils/shelfLife.ts`
- **Nutrition**: `src/utils/nutrition.ts`
- **Recipe ranking**: `src/utils/recipeMatch.ts`

## Testing & Quality
- `npm run lint` / `format` / `typecheck` / `test`
- Jest tests: `tests/*.test.ts`
- CI workflow: `.github/workflows/ci.yml`

## Next steps
- Replace in-memory pantry with Firestore CRUD.
- Add camera ingestion (Expo Camera + on-device OCR/barcode).
- Wire push notifications (expiry alerts).
- Integrate RevenueCat for subscriptions.

Enjoy the speed — ship the core loop first, then layer the fancy parts.
