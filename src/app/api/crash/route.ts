import { put } from "@vercel/blob";
import { parseCrash, readCapped } from "@/lib/app-reports";

// A crash report from the Cra app, sent after the user said yes (or chose "Send automatically").
// It goes to a private Vercel Blob store in Frankfurt, one file per report; scripts/crashes.mjs
// counts them. Not to Phantom: a crash there would count as another user of the day.
// The sender's IP is not stored.
export async function POST(request: Request) {
  const text = await readCapped(request, 600 * 1024);
  if (text === null) return new Response(null, { status: 413 });
  const crash = parseCrash(text);
  if (!crash) return new Response(null, { status: 400 });
  const day = new Date().toISOString().slice(0, 10);
  try {
    await put(`crashes/${day}/${crash.id}.json`, text, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
  } catch {
    return new Response(null, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
