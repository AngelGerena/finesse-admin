/* JA Paint Pro: Instagram "Recent work" feed, core logic.
   Pure functions with the network and storage passed in, so it can be tested
   without Instagram or Netlify. The Netlify functions in ../functions wrap this. */

export const IG_HOST = "https://graph.instagram.com";
export const IG_VERSION = "v25.0";          // bump when Meta retires it
export const MAX_ITEMS = 10;                 // show the 10 most recent photos
export const REFRESH_AFTER_DAYS = 30;        // long-lived tokens last 60 days; refresh at 30
const FIELDS = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{id,media_type,media_url,thumbnail_url}";

/* Posts with this tag in the caption are left off the website. */
export const HIDE_TAG = /#(nosite|noweb)\b/i;

/* Turn one Instagram post into a website photo (or null to skip it). */
export function toPhoto(m, { includeVideos = false } = {}) {
  if (!m || !m.id) return null;
  if (m.caption && HIDE_TAG.test(m.caption)) return null;
  let url = null;
  if (m.media_type === "IMAGE") url = m.media_url;
  else if (m.media_type === "CAROUSEL_ALBUM") {
    const kids = (m.children && m.children.data) || [];
    const img = kids.find(k => k.media_type === "IMAGE");
    url = img ? img.media_url : (includeVideos && kids[0] ? kids[0].thumbnail_url : null);
  } else if (m.media_type === "VIDEO" && includeVideos) url = m.thumbnail_url;
  if (!url) return null;
  return { id: String(m.id), sourceUrl: url, permalink: m.permalink || "", timestamp: m.timestamp || "", alt: altFrom(m.caption) };
}

/* A short, clean description from the caption: first line, no hashtags or mentions, max 120 characters. */
export function altFrom(caption) {
  if (!caption) return "Recent work by JA Paint Pro";
  let t = String(caption).split("\n")[0].replace(/[#@][\w.]+/g, "").replace(/\s+/g, " ").trim();
  t = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").trim();
  if (!t) return "Recent work by JA Paint Pro";
  return t.length > 120 ? t.slice(0, 117).replace(/\s+\S*$/, "") + "..." : t;
}

/* Newest first, photos only, at most MAX_ITEMS. */
export function pickLatest(media, opts) {
  return (media || []).map(m => toPhoto(m, opts)).filter(Boolean)
    .sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)))
    .slice(0, MAX_ITEMS);
}

/* Fetch enough recent posts to fill 10 photos even if some are skipped. */
export async function fetchMedia(fetchFn, token) {
  const url = `${IG_HOST}/${IG_VERSION}/me/media?fields=${encodeURIComponent(FIELDS)}&limit=25&access_token=${encodeURIComponent(token)}`;
  const r = await fetchFn(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = new Error("Instagram: " + ((j.error && j.error.message) || r.status));
    e.code = j.error && j.error.code; throw e;
  }
  return j.data || [];
}

/* Long-lived tokens expire after 60 days unless refreshed. */
export async function refreshToken(fetchFn, token) {
  const url = `${IG_HOST}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`;
  const r = await fetchFn(url);
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error("Token refresh failed: " + ((j.error && j.error.message) || r.status));
  return { token: j.access_token, expiresIn: j.expires_in };
}

/* The sniffer: one check. Returns what happened.
   store: { getJSON(key), setJSON(key,val), setBytes(key, buf, type), del(key), list(prefix) }
   env:   { IG_ACCESS_TOKEN } (only used the very first time, after that the refreshed token lives in the store) */
export async function sniff({ fetchFn, store, env, now = Date.now(), includeVideos = false, log = () => {} }) {
  const state = (await store.getJSON("state")) || {};
  let token = state.token || env.IG_ACCESS_TOKEN;
  if (!token) throw new Error("Missing IG_ACCESS_TOKEN");

  // 1. keep the token alive
  const tokenAge = now - (state.tokenSavedAt || 0);
  if (!state.tokenSavedAt || tokenAge > REFRESH_AFTER_DAYS * 864e5) {
    try {
      const t = await refreshToken(fetchFn, token);
      token = t.token; state.token = token; state.tokenSavedAt = now;
      log("token refreshed");
    } catch (e) { log("token refresh skipped: " + e.message); if (!state.tokenSavedAt) state.tokenSavedAt = now; }
  }

  // 2. look for new posts
  const latest = pickLatest(await fetchMedia(fetchFn, token), { includeVideos });
  const oldFeed = (await store.getJSON("feed")) || { items: [] };
  const oldIds = oldFeed.items.map(i => i.id);
  const newIds = latest.map(i => i.id);
  const changed = oldIds.join(",") !== newIds.join(",");
  state.lastCheck = now;
  if (!changed) { await store.setJSON("state", state); return { changed: false, count: latest.length }; }

  // 3. save copies of new photos (Instagram's image links expire, so the site serves its own copy)
  const added = latest.filter(i => !oldIds.includes(i.id));
  for (const item of added) {
    const r = await fetchFn(item.sourceUrl);
    if (!r.ok) throw new Error("Could not download photo " + item.id);
    const buf = Buffer.from(await r.arrayBuffer());
    await store.setBytes("img/" + item.id, buf, r.headers.get("content-type") || "image/jpeg");
  }
  // 4. remove photos that dropped out of the top 10
  const removed = oldIds.filter(id => !newIds.includes(id));
  for (const id of removed) await store.del("img/" + id);

  const feed = {
    updated: new Date(now).toISOString(),
    items: latest.map(i => ({ id: i.id, src: "/api/ig-img/" + i.id, alt: i.alt, permalink: i.permalink, date: i.timestamp }))
  };
  await store.setJSON("feed", feed);
  state.lastChange = now;
  await store.setJSON("state", state);
  log(`feed updated: +${added.length} -${removed.length}`);
  return { changed: true, added: added.map(i => i.id), removed, count: feed.items.length };
}
