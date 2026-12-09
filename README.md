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

### site config (theme key, hub url, site url)

one shared site config, `assets/shared/js/site-config.js`, holds the
three values that tie this site to oz's setup — a fork changes them
there and nowhere else:

- `themeKey` — the localStorage key the theme toggle and the head
  bootstrap use. default `"casuconsulto-theme"`, shared with the other
  explorer/reader sites so the theme choice follows the reader across
  them. the toggle also honors a `data-storage-key` attribute on its
  `<script>` tag and `window.DIRECTION04_THEME_KEY`, in that order,
  before `SITE_CONFIG.themeKey`.
- `hubUrl` — the projects hub this site belongs to.
  default `https://casuconsulto.click`. (this repo has no hub link in
  its pages; the value is kept so the config shape matches the other
  explorer/reader sites.)
- `siteUrl` — this site's own canonical url.
  default `https://queue.casuconsulto.click`.

## deploy

static site, no build step. from this directory:

    vercel deploy --prod --yes --scope ${VERCEL_SCOPE:-ozmos}

`VERCEL_SCOPE` — the vercel scope in the deploy line above
(default `ozmos`).

a fresh clone needs `vercel link` first (the `.vercel/` linkage is
per-machine state and is not committed).
