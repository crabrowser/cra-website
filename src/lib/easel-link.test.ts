import assert from "node:assert/strict";
import { deflateRawSync } from "node:zlib";
import { test } from "node:test";
import { bounds, colorOf, installURL, payloadOf, readEaselLink } from "./easel-link.ts";

/**
 * The version-1 link from the app's EaselShareLinkTests.versionOneLink (cra repo). Both sides read
 * the same string: if either fails, links people already sent stop opening.
 */
const versionOneLink =
  "https://crabrowser.app/easel#Nc7BCsIwEATQf5nzYrY1iga8CIJXz9JDqZFGUxvaVIrSf3ejFkKYXV6GvOFgzm9c5WZi2jAtuSDcYRDtGEHoJR6t963kF0yuJ_r5jClPnPT8QpQLvU2PahnD0AVvMfsVk5y1Jr35--CqOHTJNzA8O6aMpXS1pWWu_9K7x11YlN_iMJZN6iUMMtUxht4oZX_bRdU2qsRUfDvPUNubyk-7HWQRhFe18z41Sd63ZXeR_ITJpg8";

const hashOf = (wire: unknown) => "#" + deflateRawSync(JSON.stringify(wire)).toString("base64url");
const jpeg = "/9j/2Q==";

test("opens the app's version-1 link", async () => {
  const easel = await readEaselLink(new URL(versionOneLink).hash);
  assert.deepEqual(easel, {
    title: "Board",
    titleStyle: "standard",
    titleSize: 34,
    palette: "chill",
    items: [
      { kind: "text", frame: { x: 0, y: 0, width: 80, height: 30 }, text: "Hello", size: 24, style: "standard", fixedWidth: false },
      { kind: "ellipse", frame: { x: 10, y: 20, width: 30, height: 40 }, shade: "purple" },
      { kind: "picture", frame: { x: 50, y: 50, width: 64, height: 48 }, picture: `data:image/jpeg;base64,${jpeg}` },
      { kind: "link", frame: { x: 0, y: 100, width: 459, height: 324 }, url: "https://example.com/a", host: "example.com", title: "Example" },
    ],
  });
  // The whole link and Open in Cra's address read the same.
  assert.deepEqual(await readEaselLink(versionOneLink), easel);
  assert.deepEqual(await readEaselLink(installURL(payloadOf(versionOneLink))), easel);
  assert.deepEqual(await readEaselLink(`cra-easel://${payloadOf(versionOneLink)}`), easel);
});

test("draws colours as the app does on its dark canvas", async () => {
  const easel = (await readEaselLink(versionOneLink))!;
  assert.equal(colorOf(easel.items[1], easel.palette), "#A6729D");
  // Black ink swaps to white in the dark; a rectangle with nothing picked is light green.
  assert.equal(colorOf({ kind: "draw", frame: { x: 0, y: 0, width: 1, height: 1 }, points: [[0, 0]] }, "vibrant"), "#FFFFFF");
  assert.equal(colorOf({ kind: "rect", frame: { x: 0, y: 0, width: 1, height: 1 } }, "vibrant"), "#34E895");
  assert.deepEqual(bounds(easel.items), { x: 0, y: 0, width: 459, height: 424 });
});

test("a hand-made link can't sneak anything in", async () => {
  const gif = Buffer.from("GIF89a......").toString("base64");
  const easel = await readEaselLink(
    hashOf({
      v: 1,
      t: "   ",
      i: [
        { k: "link", f: [0, 0, 1, 1], u: "javascript:alert(1)" },
        { k: "link", f: [0, 0, 1, 1], u: "file:///etc/passwd" },
        { k: "capture", f: [0, 0, 1, 1], u: "cra://settings", m: 0 },
        { k: "picture", f: [0, 0, 1, 1], m: 7 },
        { k: "picture", f: [0, 0, 1, 1], m: 1 },
        { k: "picture", f: [0, 0, 1, 1], m: 2 },
        { k: "text", f: [1e300, 0, 1, 1], s: "far", z: 12 },
        { k: "text", f: [0, 0, -5, 1], s: "negative", z: 12 },
        { k: "text", f: [0, 0, 1, 1], s: "huge", z: 9000 },
        { k: "arrow", f: [0, 0, 1, 1], a: [1, 2, 3] },
        { k: "draw", f: [0, 0, 1, 1], pts: [1, 2, 3] },
        { k: "script", f: [0, 0, 1, 1] },
        { k: "rect", f: [0, 0, 1, 1], c: "red; background:url(x)", sh: "neon" },
      ],
      m: [jpeg, gif, 'x" onerror="alert(1)'],
    }),
  );
  assert.ok(easel);
  assert.equal(easel.title, "Untitled Easel");
  assert.deepEqual(
    easel.items.map((i) => i.kind),
    ["picture", "rect"],
  );
  assert.deepEqual(easel.items[1], { kind: "rect", frame: { x: 0, y: 0, width: 1, height: 1 } });

  assert.equal(await readEaselLink(hashOf({ v: 2, t: "Later", i: [{ k: "rect", f: [0, 0, 1, 1] }] })), null);
  assert.equal(await readEaselLink(hashOf({ v: 1, t: "Empty", i: [] })), null);
  assert.equal(await readEaselLink("#not-a-link"), null);
  assert.equal(await readEaselLink(""), null);
});
