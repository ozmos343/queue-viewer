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

## config

the viewer reads three google drive folders through the serverless api.
set these env vars on the vercel project to point it at your own folders;
with none set it defaults to oz's folders, so the live site works
unchanged:

- `QUEUE_FOLDER_ID` — the queue folder (active items)
- `ARCHIVE_FOLDER_ID` — the archive subfolder
- `INNOVATOR_FOLDER_ID` — the innovator logs folder
- `GOOGLE_SERVICE_ACCOUNT_JSON` — the service-account key json, whole
  file as one value (required for live reads; without it the page falls
  back to the frozen snapshot under `snapshot/`)

the page itself holds no copy of the folder ids — it reads them from the
`/api/queue` response on boot. a visitor can still point the in-browser
drive connection at their own folders via the drive setup panel; the
client id and folder ids are saved in that browser's localstorage
(`aq_client_id`, `aq_queue_folder`, `aq_innovator_folder`) as a user
override, not a default.

`build-snapshot.py` regenerates the static snapshot from the live api —
`curl -s "${QUEUE_VIEWER_API_URL:-https://queue.casuconsulto.click/api/queue}" -o /tmp/live-queue.json`,
then `python3 build-snapshot.py /tmp/live-queue.json`.

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ozmos

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed).
