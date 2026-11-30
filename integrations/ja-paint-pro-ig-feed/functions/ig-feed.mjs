/* GET /api/ig-feed -> { updated, items:[{id,src,alt,permalink,date}] } (max 10, newest first) */
import { igStore } from "./_store.mjs";
export default async () => {
  const feed = (await igStore().getJSON("feed")) || { updated: null, items: [] };
  return new Response(JSON.stringify(feed), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=120, s-maxage=300" }
  });
};
export const config = { path: "/api/ig-feed" };
