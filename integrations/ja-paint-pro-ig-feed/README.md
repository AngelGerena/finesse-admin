# JA Paint Pro: Instagram "Recent work" feed

**Status: built and tested, not switched on.** Nothing in this folder deploys. The website's old before/after gallery is hidden in the meantime.

## What it does
- **The sniffer** (`functions/ig-sniffer.mjs`) runs every 20 minutes on Netlify.
  - It checks @japaintpro for new posts through Instagram's official API.
  - When there's a new post, it rebuilds the list of the **10 most recent photos**.
- **Photos**
  - Carousels use their first photo. Videos are skipped (set `IG_INCLUDE_VIDEOS=1` to use their cover image).
  - To keep a post off the website, put `#nosite` in its caption.
  - The site serves its own saved copy of each photo, because Instagram's image links expire after a few days. Copies of photos that drop out of the top 10 are deleted.
- **The website** (`site/ig-feed.js`) shows those 10 photos in the existing gallery and lightbox, titled "Recent work" / "Trabajos recientes". It also checks for new ones every 10 minutes while someone has the page open.
- **Access token:** refreshed automatically every 30 days. Instagram's long-lived tokens last 60.
- **If Instagram is down or the token breaks**, the site keeps showing the last good set of photos.

## Cost
$0. The Instagram API is free, and two Netlify features handle the rest at no cost:
- Scheduled Functions: about 2,200 runs a month.
- Blobs storage: about 10 photos.

## To switch it on
1. **Javier's Instagram** must be a Business or Creator account (Settings > Account type). It's free and his posts stay the same.
2. **Meta developer app**
   - At developers.facebook.com, create an app, add "Instagram API with Instagram Login", and add @japaintpro as a tester.
   - Generate a token with `instagram_business_basic` and exchange it for a long-lived token.
3. **Netlify** (finessemediapro site > Environment variables)
   - Add `IG_ACCESS_TOKEN` = the long-lived token. The token only ever goes into Netlify, never into code or chat.
   - Optional: `IG_INCLUDE_VIDEOS=1`.
4. **Move the code into place**
   - Copy `lib/` and `functions/` into `netlify/functions/ja-ig/` at the repo root. Keep the folder names so the import paths still work.
   - Run `npm i @netlify/blobs`.
5. **Website**
   - Copy `site/ig-feed.js` to `static-site/proposals/ja-paint-pro/js/`.
   - Add `<script src="js/ig-feed.js"></script>` after `js/live.js` in `index.html`.
6. Deploy. The first check runs within 20 minutes, and the gallery appears as soon as it finds photos.

When it's live, also turn the portal's Gallery page into an "Instagram feed" status page, so Javier knows his photos come from Instagram.

## Endpoints
- `GET /api/ig-feed` returns `{ updated, items: [{ id, src, alt, permalink, date }] }`, newest first, 10 at most.
- `GET /api/ig-img/:id` returns the saved photo.

## Test
`node test/run.mjs` runs offline against a fake Instagram. It checks:
- the 10-photo limit, newest first
- skipping videos and `#nosite` posts
- a new upload showing up first while the oldest drops off and its copy is deleted
- no downloads when nothing changed
- the token refresh
- that the site keeps the last good feed when Instagram errors
