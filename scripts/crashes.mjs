// Crash reports the Cra app sent (src/app/api/crash), counted by day, version, process and exception.
//
//   vercel env pull .env.local --environment development   # once, for BLOB_READ_WRITE_TOKEN
//   node --env-file=.env.local scripts/crashes.mjs          # the last 14 days
//   node --env-file=.env.local scripts/crashes.mjs 30       # the last 30
//   node --env-file=.env.local scripts/crashes.mjs show <id> > report.json
import { get, list } from "@vercel/blob";

const [cmd, arg] = process.argv.slice(2);

async function read(pathname) {
  const r = await get(pathname, { access: "private" });
  return new Response(r.stream).text();
}

async function all(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

if (cmd === "show") {
  const blob = (await all("crashes/")).find((b) => b.pathname.endsWith(`${arg}.json`));
  if (!blob) {
    console.error(`no crash report ${arg}`);
    process.exit(1);
  }
  process.stdout.write(await read(blob.pathname));
  process.exit(0);
}

const days = Number(cmd) > 0 ? Number(cmd) : 14;
const since = new Date(Date.now() - days * 86400_000).toISOString().slice(0, 10);
const blobs = (await all("crashes/")).filter((b) => b.pathname.split("/")[1] >= since);
const groups = new Map();
let unread = 0;
for (const b of blobs) {
  let report;
  try {
    report = JSON.parse(await read(b.pathname));
  } catch {
    unread += 1; // just written and not readable yet, or not a report
    continue;
  }
  const frames = report.body.threads?.find((t) => t.triggered)?.frames ?? [];
  const top = frames.slice(0, 2).map((f) => f.symbol ?? `+${f.imageOffset}`).join(" ← ");
  const key = [report.header.app_version, report.header.app_name, report.body.exception?.type ?? "?", top].join(" · ");
  const g = groups.get(key) ?? { count: 0, days: new Set(), ids: [] };
  g.count += 1;
  g.days.add(b.pathname.split("/")[1]);
  g.ids.push(report.id);
  groups.set(key, g);
}
console.log(`${blobs.length} crash reports since ${since}${unread ? ` (${unread} not readable yet)` : ""}`);
for (const [key, g] of [...groups].sort((a, b) => b[1].count - a[1].count)) {
  console.log(`${String(g.count).padStart(4)}  ${key}  (${[...g.days].sort().join(", ")}; e.g. ${g.ids[0]})`);
}
