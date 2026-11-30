/* Netlify Blobs adapter for ig-core's store interface. */
import { getStore } from "@netlify/blobs";
export function igStore() {
  const s = getStore({ name: "ja-paint-pro-ig", consistency: "strong" });
  return {
    getJSON: (k) => s.get(k, { type: "json" }),
    setJSON: (k, v) => s.setJSON(k, v),
    setBytes: (k, buf, type) => s.set(k, buf, { metadata: { type } }),
    getBytes: (k) => s.getWithMetadata(k, { type: "arrayBuffer" }),
    del: (k) => s.delete(k)
  };
}
