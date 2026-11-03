// First-party proxy for Phantom's events (the script is the /phantom.js rewrite
// in next.config.ts). A route handler rather than a rewrite so the visitor's
// IP and the geo Vercel resolved for them reach Phantom, not this server's.
export async function POST(request: Request) {
  const host = process.env.NEXT_PUBLIC_PHANTOM_HOST;
  if (!host) return new Response(null, { status: 204 });

  const h = request.headers;
  const forward: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": h.get("user-agent") ?? "",
    Origin: h.get("origin") ?? "",
    "X-Phantom-Ip": (h.get("x-forwarded-for") ?? "").split(",")[0].trim(),
    "X-Phantom-Country": h.get("x-vercel-ip-country") ?? "",
    "X-Phantom-Region": h.get("x-vercel-ip-country-region") ?? "",
    "X-Phantom-City": h.get("x-vercel-ip-city") ?? "",
  };
  for (const key of Object.keys(forward)) if (!forward[key]) delete forward[key];

  const res = await fetch(`${host}/api/collect`, {
    method: "POST",
    headers: forward,
    body: await request.text(),
  });
  // fetch has already decompressed Phantom's body, so its Content-Encoding and
  // Content-Length no longer describe it: passing them on made browsers fail to
  // decode the reply (ERR_CONTENT_DECODING_FAILED).
  return new Response(await res.text(), {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" },
  });
}
