import { parseStats, phantomEvent, readCapped } from "@/lib/app-reports";

// The Cra app's daily usage report, for people who turned on Settings ▸ Privacy ▸ Share
// anonymous usage stats. Checked against what the privacy page says it holds, then stored as one
// event in Phantom's "Cra app" site. The sender's IP is not passed on. Each report has a new id, so
// it is a new visitor there: visitors per day are the day's users who share, and the event name
// (the version) breaks them down by version in Phantom's events report.
export async function POST(request: Request) {
  const text = await readCapped(request, 16 * 1024);
  if (text === null) return new Response(null, { status: 413 });
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  const stats = parseStats(json);
  if (!stats) return new Response(null, { status: 400 });
  const { id, ...data } = stats;
  const ok = await phantomEvent(id, `Cra ${stats.version}`, data).catch(() => false);
  return new Response(null, { status: ok ? 204 : 503 });
}
