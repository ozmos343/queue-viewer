# queue viewer

a viewer for oz's agentic queue — a faithful port of the original queue
card, 82 items with detail view, plus a frozen snapshot.

## files
- `index.html` — the viewer
- `snapshot/` — the frozen queue snapshot (82 items, frozen 2026-11-26
  23:35 cst; only refreshes on redeploy)
- `build-snapshot.py` — the snapshot builder
- `api/` — serverless api routes
- `takedown-2026-12-04.md` — takedown note

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ozmos

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed).
