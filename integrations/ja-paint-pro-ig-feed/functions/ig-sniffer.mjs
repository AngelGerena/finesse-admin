/* Scheduled every 20 minutes: watches @japaintpro for new posts and updates the feed. */
import { sniff } from "../lib/ig-core.mjs";
import { igStore } from "./_store.mjs";

export default async () => {
  try {
    const res = await sniff({ fetchFn: fetch, store: igStore(), env: process.env, includeVideos: process.env.IG_INCLUDE_VIDEOS === "1", log: (m) => console.log("[ig-sniffer]", m) });
    console.log("[ig-sniffer]", JSON.stringify(res));
  } catch (e) {
    console.error("[ig-sniffer] failed:", e.message);   // the site keeps showing the last good feed
  }
};
export const config = { schedule: "*/20 * * * *" };
