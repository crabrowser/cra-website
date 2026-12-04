import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { appLinkEvent, appLinkTarget, type AppLink } from "@/lib/app-links";
import { phantomEvent } from "@/lib/app-reports";

// The app's GitHub buttons (lib/app-links.ts): count the click in Phantom once the answer is sent, then go on. A
// temporary redirect that no one may keep, so every click comes back here.
export async function GET(request: Request, { params }: { params: Promise<{ link: string }> }) {
  const { link } = await params;
  const target = appLinkTarget(link);
  if (!target) return new Response(null, { status: 404 });
  const event = appLinkEvent(link as AppLink, new URL(request.url).searchParams);
  if (event) after(() => phantomEvent(randomUUID(), "App link", event, { website: process.env.PHANTOM_APP_WEBSITE_ID, path: `go/${link}` }).catch(() => false));
  return new Response(null, { status: 302, headers: { Location: target, "Cache-Control": "no-store" } });
}
