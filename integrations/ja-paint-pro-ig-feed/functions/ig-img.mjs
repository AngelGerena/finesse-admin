/* GET /api/ig-img/:id -> the saved copy of an Instagram photo */
import { igStore } from "./_store.mjs";
export default async (req, context) => {
  const id = String(context.params.id || "").replace(/[^0-9A-Za-z_]/g, "");
  if (!id) return new Response("Not found", { status: 404 });
  const hit = await igStore().getBytes("img/" + id);
  if (!hit || !hit.data) return new Response("Not found", { status: 404 });
  return new Response(hit.data, {
    headers: { "content-type": (hit.metadata && hit.metadata.type) || "image/jpeg", "cache-control": "public, max-age=86400, immutable" }
  });
};
export const config = { path: "/api/ig-img/:id" };
