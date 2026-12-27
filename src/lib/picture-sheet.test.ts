import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { love } from "../content/love.ts";
import { creditedLogins } from "../content/people.ts";
import { releases } from "../content/releases.ts";
import { sheetStyle, type PictureSheet } from "./picture-sheet.ts";

const root = path.join(import.meta.dirname, "../..");
const read = (name: string) => JSON.parse(readFileSync(path.join(root, `src/content/sheets/${name}.json`), "utf8"));
const avatars: Record<string, PictureSheet & { missing: string[] }> = read("avatars");
const again = "run `node scripts/picture-sheets.mjs` and commit what it writes";

test("a sheet is moved so only the asked-for cell shows, at any size", () => {
  const sheet = { src: "/sheets/x.webp", names: ["a", "b", "c", "d", "e"] };
  const place = (name: string) => {
    const s = sheetStyle(sheet, name);
    return s && [s.left, s.top, s.width, s.height];
  };
  assert.deepEqual(place("a"), [0, 0, "300%", "200%"]);
  assert.deepEqual(place("c"), ["-200%", 0, "300%", "200%"]);
  assert.deepEqual(place("e"), ["-100%", "-100%", "300%", "200%"]);
  assert.equal(place("f"), null);
  // A quarter of a picture's size around each: the second starts 1 + 2/4 across, plus its own 1/4.
  const spaced = sheetStyle({ ...sheet, gutter: 0.25 }, "b");
  assert.deepEqual([spaced?.left, spaced?.top, spaced?.width, spaced?.height], ["-175%", "-25%", "450%", "300%"]);
});

test("every release has a sheet with everyone its notes show, so a page asks for one picture, not ninety", () => {
  for (const release of releases) {
    const sheet = avatars[release.version];
    const covered = new Set([...(sheet?.names ?? []), ...(sheet?.missing ?? [])]);
    const left = creditedLogins(release).filter((login) => !covered.has(login));
    assert.deepEqual(left, [], `Cra ${release.version}: ${again}`);
  }
});

test("the /love portraits and the mockups' favicons are all in their sheets", () => {
  const portraits = new Set(love.flatMap((l) => (l.avatar ? [l.avatar] : [])));
  assert.deepEqual([...portraits].filter((p) => !read("love").names.includes(p)), [], again);
  const favicons = readdirSync(path.join(root, "public/mockups/favicons")).filter((f) => f.endsWith(".png"));
  assert.deepEqual(favicons.filter((f) => !read("favicons").names.includes(f.slice(0, -4))), [], again);
});

test("every sheet's file is there", () => {
  for (const { src } of [...Object.values(avatars), read("love"), read("favicons")]) assert.ok(existsSync(path.join(root, "public", src)), src);
});

test("nothing goes through Vercel's image optimiser, which bills each picture", () => {
  assert.match(readFileSync(path.join(root, "next.config.ts"), "utf8"), /images: \{ unoptimized: true \}/);
});
