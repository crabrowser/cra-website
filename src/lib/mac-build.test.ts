import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { macBuild, readMacChip } from "./mac-build.ts";

const source = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
/** A Chromium browser's navigator.userAgentData, answering with this architecture. */
const chromium = (architecture?: string) => ({ getHighEntropyValues: async () => ({ architecture }) });

test("Chromium on an Intel Mac gets the Intel build", async () => {
  const chip = await readMacChip(chromium("x86"));
  assert.equal(chip, "intel");
  assert.deepEqual(macBuild(chip), { file: "Cra-Intel.dmg", link: "dmgIntelUrl" });
});

test("Chromium on Apple silicon gets the Apple silicon build", async () => {
  const chip = await readMacChip(chromium("arm"));
  assert.equal(chip, "arm");
  assert.deepEqual(macBuild(chip), { file: "Cra.dmg", link: "dmgUrl" });
});

test("a browser that doesn't say gets the Apple silicon build", async () => {
  // Safari and Firefox have no userAgentData.
  assert.equal(await readMacChip(undefined), "unknown");
  // An empty or missing answer, and a browser that refuses to give one.
  assert.equal(await readMacChip(chromium("")), "unknown");
  assert.equal(await readMacChip(chromium()), "unknown");
  assert.equal(await readMacChip({ getHighEntropyValues: () => Promise.reject(new Error("NotAllowedError")) }), "unknown");
  assert.deepEqual(macBuild("unknown"), macBuild("arm"));
});

test("each build's link is the release asset of its name", () => {
  for (const chip of ["intel", "arm"] as const) {
    const { file, link } = macBuild(chip);
    assert.ok(source("content/site.ts").includes(`  ${link}: "https://github.com/crabrowser/cra/releases/latest/download/${file}"`), link);
  }
});

test("the home page's buttons and the install guide link the Intel build", () => {
  for (const path of ["components/sections/download-dock.tsx", "components/sections/closing-cta.tsx"]) {
    assert.match(source(path), /<DownloadButton[^>]*\sintelLink\b/, path);
  }
  assert.match(source("components/site/download-button.tsx"), /intelLink && [^\n]*<IntelLink\b/);
  assert.match(source("components/site/download-notice.tsx"), /<IntelLink\b/);
  assert.match(source("components/site/intel-link.tsx"), /href=\{site\.dmgIntelUrl\}/);
});

test("the button and the guide's manual link take the build for the visitor's chip", () => {
  assert.match(source("lib/download.ts"), /macBuild\(currentMacChip\(\)\)/);
  assert.match(source("components/site/download-notice.tsx"), /macBuild\(useMacChip\(\)\)/);
});
