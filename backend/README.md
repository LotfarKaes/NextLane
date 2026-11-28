# Backend (placeholder)

This folder is reserved for a **standalone API** (e.g. Node, Nest, or another service) when you are ready to move off demo/mock data.

**Step 1:** no server implementation. The Next.js app exposes a minimal health check at `GET /api/health` for future wiring.

Suggested future layout:

```
backend/
  src/
    index.ts
    routes/
    services/
  package.json
```

Connect the frontend via `NEXT_PUBLIC_API_URL` (see root `.env.example`).