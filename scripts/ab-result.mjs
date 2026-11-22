// The home page's Arc section A/B test, decided by fixed rules (src/lib/ab-stats.ts).
//
//   node --experimental-strip-types scripts/ab-result.mjs <a visitors> <a downloaders> <b visitors> <b downloaders> <start YYYY-MM-DD>
//
// Read the four numbers in Phantom ("Cra" site), with the range from the test's start to now and the
// filter OS = macOS (only Macs can download):
//   https://phantom.kildahl.dk/?site=6036fc85-f159-4ecb-8fb1-b2d1c527f351&range=custom&from=<start ms>&to=<now ms>&f=os%3AmacOS
// In the event properties card: `variant` a and b are the visitors on each side (arc_test_view),
// `arcVariant` a and b the ones who then downloaded (download_dmg). All four count distinct visitors.
// a = the section shown, b = left out.
import { evaluate } from "../src/lib/ab-stats.ts";

const [na, da, nb, db, start] = process.argv.slice(2);
if (!start) {
  console.error("usage: node --experimental-strip-types scripts/ab-result.mjs <a visitors> <a downloaders> <b visitors> <b downloaders> <start YYYY-MM-DD>");
  process.exit(2);
}
const days = Math.floor((Date.now() - Date.parse(`${start}T00:00:00Z`)) / 86_400_000);
const r = evaluate({ visitors: +na, converted: +da }, { visitors: +nb, converted: +db }, days);
const pct = (x) => `${(x * 100).toFixed(1)} %`;
console.log(`a (section shown):   ${da} of ${na} downloaded, ${pct(r.rateA)}`);
console.log(`b (section left out): ${db} of ${nb} downloaded, ${pct(r.rateB)}`);
console.log(`b vs a: ${r.lift >= 0 ? "+" : ""}${pct(r.lift)} (difference ${pct(r.rateB - r.rateA)}, 95 % between ${pct(r.diffLow)} and ${pct(r.diffHigh)}), p=${r.p.toFixed(3)}`);
console.log(`split ${na}/${nb}, p=${r.splitP.toFixed(3)}; ${days} days run; ${r.needed} visitors needed per side`);
console.log(`verdict: ${r.verdict.why}`);
