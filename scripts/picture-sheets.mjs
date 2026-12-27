#!/usr/bin/env node
/**
 * Makes the picture sheets (src/lib/picture-sheet.ts): one per release with the avatars of everyone its notes
 * thank, one for the /love portraits and one for the mockups' favicons.
 *
 *   node scripts/picture-sheets.mjs             the sheets whose people or pictures changed
 *   node scripts/picture-sheets.mjs --refresh   every sheet again, with today's avatars
 *
 * Run it when a release's notes are written, and commit public/sheets and src/content/sheets with them. Forgetting
 * breaks nothing: whoever isn't in a sheet loads from /avatar, one request each, and the unit tests say so.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { love } from "../src/content/love.ts";
import { creditedLogins } from "../src/content/people.ts";
import { releases } from "../src/content/releases.ts";
import { sheetColumns } from "../src/lib/picture-sheet.ts";

const root = path.join(import.meta.dirname, "..");
const files = path.join(root, "public/sheets");
const manifests = path.join(root, "src/content/sheets");
const refresh = process.argv.includes("--refresh");

const readManifest = async (name) => JSON.parse(await readFile(path.join(manifests, `${name}.json`), "utf8").catch(() => "{}"));
const writeManifest = (name, value) => writeFile(path.join(manifests, `${name}.json`), `${JSON.stringify(value, null, 1)}\n`);

/** Draws `pictures` ([name, bytes]) as `cell`-pixel squares, `gap` pixels around each (its own edge carried on, or
 * nothing for icons), and saves them under a name made from the contents. */
async function draw(name, pictures, cell, { fit = "cover", gap = 0 } = {}) {
  const columns = sheetColumns(pictures.length);
  const step = cell + 2 * gap;
  const cells = await Promise.all(
    pictures.map(async ([, bytes], i) => ({
      input: await sharp(await sharp(bytes).resize(cell, cell, { fit, background: "#0000" }).png().toBuffer())
        .extend({ top: gap, bottom: gap, left: gap, right: gap, background: "#0000", extendWith: fit === "cover" ? "copy" : "background" })
        .png()
        .toBuffer(),
      left: (i % columns) * step,
      top: Math.floor(i / columns) * step,
    })),
  );
  const image = await sharp({
    create: { width: columns * step, height: Math.ceil(pictures.length / columns) * step, channels: 4, background: "#0000" },
  })
    .composite(cells)
    .webp({ quality: 82, effort: 6 })
    .toBuffer();
  const file = `${name}-${createHash("sha256").update(image).digest("hex").slice(0, 8)}.webp`;
  await writeFile(path.join(files, file), image);
  console.log(`${file}: ${pictures.length} pictures, ${Math.round(image.length / 1024)} KB`);
  return { src: `/sheets/${file}`, names: pictures.map(([n]) => n), ...(gap && { gutter: gap / cell }) };
}

const avatars = new Map();
/** One person's avatar from GitHub, or null when the account is gone. Any other failure stops the script. */
function avatar(login) {
  if (!avatars.has(login)) {
    avatars.set(
      login,
      (async () => {
        for (let attempt = 1; ; attempt++) {
          const res = await fetch(`https://avatars.githubusercontent.com/${login}?s=112`).catch(() => null);
          if (res?.ok) return Buffer.from(await res.arrayBuffer());
          if (res?.status === 404) return null;
          if (attempt === 4) throw new Error(`${login}: GitHub answered ${res?.status ?? "nothing"}`);
          await new Promise((r) => setTimeout(r, attempt * 1500));
        }
      })(),
    );
  }
  return avatars.get(login);
}

await mkdir(files, { recursive: true });
await mkdir(manifests, { recursive: true });

const old = await readManifest("avatars");
const sheets = {};
for (const release of releases) {
  const logins = creditedLogins(release);
  if (!logins.length) continue;
  const have = old[release.version];
  if (!refresh && have && logins.join() === [...have.names, ...have.missing].join()) {
    sheets[release.version] = have;
    continue;
  }
  const pictures = [];
  // Ten at a time, so GitHub isn't asked for four hundred at once.
  for (let i = 0; i < logins.length; i += 10) {
    pictures.push(...(await Promise.all(logins.slice(i, i + 10).map(async (login) => [login, await avatar(login)]))));
  }
  const found = pictures.filter(([, bytes]) => bytes);
  const missing = pictures.filter(([, bytes]) => !bytes).map(([login]) => login);
  if (missing.length) console.warn(`${release.version}: no GitHub account ${missing.join(", ")}`);
  if (found.length) sheets[release.version] = { ...(await draw(release.version, found, 112, { gap: 4 })), missing };
}
await writeManifest("avatars", sheets);

const fromPublic = async (names, file) => Promise.all(names.map(async (n) => [n, await readFile(path.join(root, "public", file(n)))]));
const portraits = [...new Set(love.flatMap((l) => (l.avatar ? [l.avatar] : [])))];
await writeManifest("love", await draw("love", await fromPublic(portraits, (n) => n), 72, { gap: 4 }));
const favicons = (await readdir(path.join(root, "public/mockups/favicons"))).filter((f) => f.endsWith(".png")).sort();
await writeManifest("favicons", await draw("favicons", await fromPublic(favicons.map((f) => f.slice(0, -4)), (n) => `mockups/favicons/${n}.png`), 64, { fit: "contain", gap: 4 }));

// Sheets nothing points at any more.
const used = new Set([...Object.values(sheets), await readManifest("love"), await readManifest("favicons")].map((s) => path.basename(s.src)));
for (const file of await readdir(files)) if (!used.has(file)) await rm(path.join(files, file));
