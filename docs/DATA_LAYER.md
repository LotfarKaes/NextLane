# Demo data layer (Step 7)

## Source file

`src/data/demo.json` — same content as `backup/legacy-static-site/data.json`.

## How to load it

```ts
import { getDemoData, getExampleById } from "@/data";

const data = getDemoData();
const fokus = getExampleById("fokus");
```

Types: `src/types/demo.ts` (`DemoData`, `ExampleId`, …).

**Example `laxicon` (Lexicon):** public content from [lexicongruppen.se](https://lexicongruppen.se/). Re-run `node scripts/seed-laxicon-demo.mjs` if needed.

**Example `svenskaflow` (SvenskaFlow):** public content from [svenskaflow.se](https://svenskaflow.se/) (language, jobs, citizenship). Re-run `node scripts/seed-svenskaflow-demo.mjs` if needed.

## Legacy vs Next.js

| Legacy | Next.js |
|--------|---------|
| `data.json` + `js/data.js` (`window.NEXTLANE_DATA`) | `import` from `@/data` |
| `fetch('data.json')` over HTTP | Bundled JSON at build time |

## API

`GET /api/demo` — small metadata summary (version, example ids). Full JSON stays in the bundle for now.

## Marketing wiring

- **Pricing** — `demoDataToPricingPlans()` in `src/data/selectors.ts`
- **FAQ** — `demoFaqItems()` → `getDemoData().faq`

Step 8–9 will use `analysis`, `channels`, `plan`, etc. for the dashboard.