// Decides one of the site's A/B tests by fixed rules (src/lib/ab-stats.ts; the tests are in src/lib/ab-tests.ts).
//
//   node --experimental-strip-types scripts/ab-result.mjs <test> <a visitors> <a downloaders> <b visitors> <b downloaders>
//
// Read the four numbers in Phantom ("Cra" site), with the range from the test's start to now and the test's
// filter (OS = macOS unless its spec says otherwise: only Macs can download); the script prints that URL:
//   https://phantom.kildahl.dk/?site=6036fc85-f159-4ecb-8fb1-b2d1c527f351&range=custom&from=<start ms>&to=<now ms>&f=os%3AmacOS
// In the event properties card the test's view field (its `viewProp`) a/b are the visitors on each side, its
// conversion field (`downloadProp`, on download_dmg and other_device events) a/b the ones who then converted.
// All four count distinct visitors. Run it without numbers to see a test's fields and start.
import { evaluate } from "../src/lib/ab-stats.ts";
import { abTests } from "../src/lib/ab-tests.ts";

const [name, na, da, nb, db] = process.argv.slice(2);
const spec = abTests[name];
if (!spec) {
  console.error(`usage: node --experimental-strip-types scripts/ab-result.mjs <${Object.keys(abTests).join("|")}> <a visitors> <a downloaders> <b visitors> <b downloaders>`);
  process.exit(2);
}
const from = Date.parse(spec.start);
const filter = spec.phantomFilter ?? "os:macOS";
const phantomUrl = `https://phantom.kildahl.dk/?site=6036fc85-f159-4ecb-8fb1-b2d1c527f351&range=custom&from=${from}&to=${Date.now()}${filter ? `&f=${encodeURIComponent(filter)}` : ""}`;
const days = Math.floor((Date.now() - from) / 86_400_000);
if (db === undefined) {
  console.log(`${name}: started ${spec.start}; visitors = "${spec.viewProp}" a/b, downloaders = "${spec.downloadProp}" a/b`);
  console.log(phantomUrl);
  process.exit(na === undefined ? 0 : 2);
}
const r = evaluate({ visitors: +na, converted: +da }, { visitors: +nb, converted: +db }, days, { minLift: spec.minLift });
const pct = (x) => `${(x * 100).toFixed(1)} %`;
console.log(`${name}, started ${spec.start}`);
console.log(`a (${spec.a}): ${da} of ${na} downloaded, ${pct(r.rateA)}`);
console.log(`b (${spec.b}): ${db} of ${nb} downloaded, ${pct(r.rateB)}`);
console.log(`b vs a: ${r.lift >= 0 ? "+" : ""}${pct(r.lift)} (difference ${pct(r.rateB - r.rateA)}, 95 % between ${pct(r.diffLow)} and ${pct(r.diffHigh)}), p=${r.p.toFixed(3)}`);
console.log(`split ${na}/${nb}, p=${r.splitP.toFixed(3)}; ${days} days run; ${r.needed} visitors needed per side`);
console.log(`verdict: ${r.verdict.why}`);
