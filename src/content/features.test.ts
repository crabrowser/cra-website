import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const root = path.join(import.meta.dirname, "../..");

test("every clip on /features has its tile poster, or each visit asks for a picture that isn't there", () => {
  const source = readFileSync(path.join(root, "src/content/features.ts"), "utf8");
  const clips = [...source.matchAll(/src: "\/releases\/([^/"]+)\/([^"]+)\.mp4"/g)].map(([, version, name]) => `${version}-${name}.jpg`);
  assert.ok(clips.length > 100);
  assert.deepEqual(clips.filter((file) => !existsSync(path.join(root, "public/features", file))), [], "make it with the ffmpeg line in features.ts");
});
