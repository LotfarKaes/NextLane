# Demo data (Step 7)

| File | Purpose |
|------|---------|
| `demo.json` | Full simulated dataset (copy of `backup/legacy-static-site/data.json`) |
| `loadDemoData.ts` | Typed loader — use `getDemoData()` instead of fetching JSON by hand |
| `selectors.ts` | Small helpers for marketing/dashboard UI |
| `index.ts` | Public exports |

Types live in `src/types/demo.ts`.

Legacy name was `window.NEXTLANE_DATA`; the React app uses `getDemoData()`.