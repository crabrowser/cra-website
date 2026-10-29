import { getMeta } from "../_lib/spook";

// IndexNow ownership-proof key file, served at /blog/indexnow.txt. When Spook
// publishes a post it pings IndexNow (Bing, Yandex, and friends - the indexes
// AI assistants search) with this site's key; the engines then fetch this file
// to verify the ping came from the site owner. The key lives in Spook and is
// public by design - no setup needed here. 404s until Spook has minted a key
// for this site (that happens automatically on the first live publish).

export async function GET() {
  const meta = await getMeta();
  if (!meta?.indexNowKey) return new Response("Not found", { status: 404 });
  return new Response(meta.indexNowKey, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
