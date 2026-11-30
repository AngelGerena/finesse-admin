/* Offline test: fake Instagram + in-memory storage. Run: node test/run.mjs */
import assert from "node:assert/strict";
import { sniff, pickLatest, altFrom } from "../lib/ig-core.mjs";

const mem = new Map();
const store = {
  getJSON: async k => (mem.has(k) ? JSON.parse(mem.get(k)) : null),
  setJSON: async (k, v) => mem.set(k, JSON.stringify(v)),
  setBytes: async (k, b) => mem.set(k, b),
  del: async k => mem.delete(k)
};
let posts = [], calls = { media: 0, refresh: 0, img: 0 }, igDown = false;
const day = n => new Date(Date.UTC(2026, 10, n, 15)).toISOString();
function post(i, type = "IMAGE", extra = {}) {
  const base = { id: "p" + i, media_type: type, permalink: "https://instagram.com/p/" + i, timestamp: day(i), caption: "Job " + i + " in Deltona #painting @japaintpro" };
  if (type === "IMAGE") base.media_url = "https://cdn/img" + i + ".jpg";
  if (type === "VIDEO") { base.media_url = "https://cdn/v" + i + ".mp4"; base.thumbnail_url = "https://cdn/t" + i + ".jpg"; }
  if (type === "CAROUSEL_ALBUM") base.children = { data: [{ id: "c" + i, media_type: "IMAGE", media_url: "https://cdn/c" + i + ".jpg" }] };
  return Object.assign(base, extra);
}
async function fetchFn(url) {
  const res = (ok, body, type) => ({ ok, status: ok ? 200 : 500, json: async () => body, arrayBuffer: async () => new TextEncoder().encode(url).buffer, headers: { get: () => type || "image/jpeg" } });
  if (url.includes("refresh_access_token")) { calls.refresh++; return res(true, { access_token: "TOKEN2", expires_in: 5184000 }); }
  if (url.includes("/me/media")) { calls.media++; if (igDown) return res(false, { error: { message: "Invalid OAuth access token", code: 190 } }); assert.ok(url.includes("access_token=TOKEN")); return res(true, { data: posts.slice().reverse() }); }
  if (url.startsWith("https://cdn/")) { calls.img++; return res(true, null); }
  throw new Error("unexpected " + url);
}
const env = { IG_ACCESS_TOKEN: "TOKEN1" };

// 12 posts: a video, a carousel, and one hidden with #nosite
for (let i = 1; i <= 12; i++) posts.push(post(i, i === 5 ? "VIDEO" : i === 7 ? "CAROUSEL_ALBUM" : "IMAGE", i === 11 ? { caption: "Behind the scenes #nosite" } : {}));

let r = await sniff({ fetchFn, store, env, now: Date.parse(day(13)) });
let feed = await store.getJSON("feed");
assert.equal(r.changed, true);
assert.equal(feed.items.length, 10, "limited to 10");
assert.deepEqual(feed.items.map(i => i.id), ["p12","p10","p9","p8","p7","p6","p4","p3","p2","p1"], "newest first, video and #nosite skipped, carousel kept");
assert.equal(feed.items[0].src, "/api/ig-img/p12");
assert.equal(feed.items[0].alt, "Job 12 in Deltona");
assert.equal(calls.img, 10, "downloaded 10 photos");
assert.equal(calls.refresh, 1, "token refreshed on first run");
assert.equal((await store.getJSON("state")).token, "TOKEN2");
console.log("PASS first run: 10 newest photos, video and #nosite skipped, token refreshed");

r = await sniff({ fetchFn, store, env, now: Date.parse(day(13)) + 20 * 60e3 });
assert.equal(r.changed, false); assert.equal(calls.img, 10); assert.equal(calls.refresh, 1);
console.log("PASS no new posts: nothing re-downloaded");

posts.push(post(14));
r = await sniff({ fetchFn, store, env, now: Date.parse(day(14)) });
feed = await store.getJSON("feed");
assert.equal(r.changed, true); assert.deepEqual(r.added, ["p14"]); assert.deepEqual(r.removed, ["p1"]);
assert.equal(feed.items[0].id, "p14"); assert.equal(feed.items.length, 10);
assert.ok(mem.has("img/p14") && !mem.has("img/p1"), "new photo saved, oldest removed");
console.log("PASS new upload: appears first, oldest drops off, its copy deleted");

const before = JSON.stringify(await store.getJSON("feed"));
igDown = true;
await assert.rejects(sniff({ fetchFn, store, env, now: Date.parse(day(15)) }), /Instagram/);
assert.equal(JSON.stringify(await store.getJSON("feed")), before);
igDown = false;
console.log("PASS Instagram error: site keeps the last good feed");

r = await sniff({ fetchFn, store, env, now: Date.parse(day(13)) + 31 * 864e5 });
assert.equal(calls.refresh, 2);
console.log("PASS token refreshed again after 30 days");

assert.equal(altFrom("Fresh exterior in Sanford ☀️ #paint\nmore"), "Fresh exterior in Sanford");
assert.equal(pickLatest([{ id: "x", media_type: "VIDEO", thumbnail_url: "t", timestamp: "1" }], { includeVideos: true }).length, 1);
console.log("PASS captions cleaned; videos optional");
console.log("\nALL TESTS PASSED");
