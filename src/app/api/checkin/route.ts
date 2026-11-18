import { parseCheckIn, phantomEvent, readableCheckIn, readCapped } from "@/lib/app-reports";

// The daily check-in every released Cra sends (CraCore's InstallCheckIn): the install id, made
// once on that Mac, the version and the chip. Stored as one event in Phantom's "Cra installs"
// site with the install id as the visitor, so its visitors per day, week or month are Cra's users
// and the event name (the version) breaks them down. The sender's IP is not passed on.
export async function POST(request: Request) {
  const text = await readCapped(request, 1024);
  if (text === null) return new Response(null, { status: 413 });
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  const checkIn = parseCheckIn(json);
  if (!checkIn) return new Response(null, { status: 400 });
  const ok = await phantomEvent(checkIn.id, `Cra ${checkIn.version}`, readableCheckIn(checkIn), {
    website: process.env.PHANTOM_INSTALLS_WEBSITE_ID,
    path: "checkin",
  }).catch(() => false);
  return new Response(null, { status: ok ? 204 : 503 });
}
