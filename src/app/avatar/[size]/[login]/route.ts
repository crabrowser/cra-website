import { avatarSource } from "@/lib/avatar";

/**
 * One GitHub avatar, already the right size from GitHub, kept a week at Vercel's edge and a day in the browser.
 * Not `next/image`: Vercel bills a transformation each time an avatar falls out of its cache, which with a few
 * hundred of them was most of the bill, and GitHub resizes for free.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ size: string; login: string }> }) {
  const { size, login } = await params;
  const source = avatarSource(size, login);
  if (!source) return missing();
  const res = await fetch(source).catch(() => null);
  const type = res?.headers.get("content-type") ?? "";
  if (res?.status === 404) return missing();
  if (!res?.ok || !type.startsWith("image/")) return new Response(null, { status: 502, headers: { "Cache-Control": "no-store" } });
  return new Response(res.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
    },
  });
}

const missing = () => new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
