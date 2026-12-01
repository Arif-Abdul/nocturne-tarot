# NOCTURNE — Tarot

A quiet, self-contained tarot site: draw a card, read it slowly. Everything runs
from static files — no build step, no server, no tracking.

## What it does

- **A cinematic way in** — a full-screen splash with a particle starfield, a
  drifting 3D card fan, pointer parallax and a staged reveal. Enter with the
  button; *Skip intro* fast-forwards the animation without skipping the gate.
- **Five ways to read** — one card, Past · Present · Future, Situation · Action ·
  Outcome, Mind · Body · Spirit, and a once-a-day card.
- **All 78 cards** with real Rider–Waite–Smith artwork, upright and reversed.
- **A full written interpretation** for every card: the scene, the card in its
  position, a way forward, and a question to sit with. Three-card spreads also
  get a synthesis of the reading as a whole.
- **Reading history** stored in your browser, with restore, per-entry delete,
  and JSON export/import.
- **Installable and offline** — a manifest and service worker precache the whole
  deck, fonts included (about 5 MB once). Opening the file directly also works;
  offline caching simply needs `http(s)`.
- **Considerate of everyone** — keyboard play, screen-reader announcements, a
  focus mode, print styles, reduced-motion support, and readable contrast.

## Run it locally

Open `index.html` in a browser. That is the whole app.

To exercise the installable/offline parts, serve the folder over HTTP:

```sh
python -m http.server 8000
# then open http://127.0.0.1:8000/
```

## Deploy

The site is plain static files, so any static host works. On GitHub Pages:

1. Push this repository to GitHub.
2. **Settings → Pages → Build and deployment**: Source *Deploy from a branch*,
   branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

All paths are relative, so it works from a project subpath without changes.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The entire app: markup, styles, and script |
| `images/` | 78 card faces + card back (WebP, JPEG fallback), social image |
| `fonts/` | Self-hosted Cinzel and Cormorant Garamond (WOFF2) |
| `icons/` | App icons for install |
| `manifest.webmanifest` | Web app manifest |
| `sw.js` | Service worker: precache + offline navigation |
| `favicon.png` | Site icon |

## Artwork

Card images are scans of the **Rider–Waite–Smith** deck (1909), which is in the
public domain. The site is a tool for reflection, not prediction.
