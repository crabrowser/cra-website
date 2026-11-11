import assert from "node:assert/strict";
import { deflateRawSync } from "node:zlib";
import { test } from "node:test";
import { readFolderLink } from "./folder-link.ts";

/**
 * The version-1 link from the app's FolderShareLinkTests.versionOneLink (cra repo). Both sides
 * read the same string: if either fails, links people already sent stop opening.
 */
const versionOneLink =
  "https://crabrowser.app/folder#XY7NCoMwEIRfRfYcDBZiIVBaEMTeeuit9BB0awQ1wWxLQfLutQpBcpyfb5gZOpCPGQgklH3XanIJmaQwFketWhyBwXvJNJF1kvPX1knxqwbbI3eoplqfyZyKWwWebUuVIewjUv-9wIXqoGxYi4h9xC9CpPmRZYdU5Cu8-21ME99crIDWVoN_srV7bVC5oO5TZxfyAzLzPw";

const hashOf = (json: string) => "#" + deflateRawSync(json).toString("base64url");

test("opens the app's version-1 link", async () => {
  const folder = await readFolderLink(new URL(versionOneLink).hash);
  assert.deepEqual(folder, {
    title: "Trip",
    items: [
      { kind: "link", title: "Flights to Copenhagen", url: "https://flights.example/search?to=CPH", host: "flights.example" },
      { kind: "link", title: "Hotel", url: "https://hotel.example/", host: "hotel.example" },
      { kind: "link", title: "maps.example", url: "https://maps.example/@55.67,12.56", host: "maps.example" },
      { kind: "folder", title: "Ideas", items: [{ kind: "link", title: "Food", url: "https://food.example/cph", host: "food.example" }] },
    ],
  });
});

test("a hand-made link only ever yields web pages", async () => {
  const json = JSON.stringify({
    v: 1,
    t: "x",
    i: [
      { t: "a", u: "javascript:alert(1)" },
      { t: "b", u: "data:text/html,hi" },
      { t: 5, u: "https://www.ok.example/" },
      { t: "empty", i: [{ t: "c", u: "file:///etc/passwd" }] },
    ],
  });
  assert.deepEqual(await readFolderLink(hashOf(json)), {
    title: "x",
    items: [{ kind: "link", title: "ok.example", url: "https://www.ok.example/", host: "ok.example" }],
  });
});

test("anything else is no folder", async () => {
  assert.equal(await readFolderLink(""), null);
  assert.equal(await readFolderLink("#not-a-folder"), null);
  assert.equal(await readFolderLink(hashOf(JSON.stringify({ v: 2, t: "x", i: [{ t: "a", u: "https://a.example/" }] }))), null);
  assert.equal(await readFolderLink(hashOf(JSON.stringify({ v: 1, t: "x", i: [] }))), null);
  // A deflate bomb stops at 1 MB instead of filling the reader's memory.
  assert.equal(await readFolderLink(hashOf(" ".repeat(5_000_000))), null);
});
