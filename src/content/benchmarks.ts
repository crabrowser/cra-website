/**
 * The benchmarks: Cra against Helium, Arc and Dia. Numbers come from
 * `benchmarks-data.json`, written by the cross-browser bench (scripts/perf/xbench in the app repo, via tosite.py)
 * and never typed by hand. Every claim on a card is worked out from those numbers here.
 */
import data from "./benchmarks-data.json";

export type BrowserId = "cra" | "helium" | "arc" | "dia";
export type Stat = { median: number; min: number; max: number; n: number };
type MetricKey = keyof typeof data;

export const browsers: readonly { id: BrowserId; name: string; version: string }[] = [
  { id: "cra", name: "Cra", version: "0.1.44 (Chromium 158)" },
  { id: "helium", name: "Helium", version: "0.21.3.1 (Chromium 157)" },
  { id: "arc", name: "Arc", version: "1.173.1" },
  { id: "dia", name: "Dia", version: "1.57.1" },
];

/** What a lower (or, for scores, higher) number means, as the card's claim says it. */
type Measure = { more: string; less: string; noun?: string };
const time: Measure = { more: "faster than", less: "slower than" };

export type BenchRow = { label: string; key: MetricKey };
export type BenchCard = {
  id: string;
  title: string;
  /** One sentence: what was measured, from what to what. */
  note: string;
  unit: string;
  digits: number;
  higherIsBetter?: boolean;
  measure: Measure;
  /** One row: bars. Several: a table, with the first row leading the claim. */
  rows: readonly BenchRow[];
  wide?: boolean;
};

export const cards: readonly BenchCard[] = [
  {
    id: "memory",
    title: "Memory",
    note: "Everything the browser’s processes hold, as Activity Monitor’s Memory column counts it.",
    unit: "MB",
    digits: 0,
    measure: { more: "less memory than", less: "more memory than" },
    rows: [
      { label: "1 tab", key: "mem1" },
      { label: "10 tabs", key: "mem10" },
      { label: "20 tabs", key: "mem20" },
      { label: "Back to 1 tab", key: "memBack" },
    ],
    wide: true,
  },
  {
    id: "launch",
    title: "Cold launch → window on screen",
    note: "From starting the app to its first window on screen.",
    unit: "ms",
    digits: 0,
    measure: time,
    rows: [{ label: "Launch", key: "launch" }],
  },
  {
    id: "new-tab",
    title: "New tab → first paint",
    note: "From Return on a URL in a new tab to the page’s first paint, tabs 2 to 20.",
    unit: "ms",
    digits: 0,
    measure: time,
    rows: [{ label: "New tab", key: "newTab" }],
  },
  {
    id: "idle-wakeups",
    title: "Idle wakeups",
    note: "How often the browser wakes the processor while nobody uses it. Fewer means longer battery life.",
    unit: "/s",
    digits: 1,
    measure: { more: "fewer wakeups than", less: "more wakeups than" },
    rows: [
      { label: "1 tab", key: "wake1" },
      { label: "20 tabs", key: "wake20" },
    ],
    wide: true,
  },
  {
    id: "idle-cpu",
    title: "Idle CPU",
    note: "With the window in front and nobody using it, 90 seconds after the last page loaded.",
    unit: "%",
    digits: 2,
    measure: { more: "less CPU than", less: "more CPU than" },
    rows: [
      { label: "1 tab", key: "cpu1" },
      { label: "20 tabs", key: "cpu20" },
    ],
    wide: true,
  },
  {
    id: "tab-switch",
    title: "Tab switch → shown",
    note: "From ⌃Tab to the other tab’s page on screen, among 20 open tabs.",
    unit: "ms",
    digits: 0,
    measure: time,
    rows: [{ label: "Tab switch", key: "tabSwitch" }],
  },
  {
    id: "speedometer",
    title: "Speedometer 3.1",
    note: "The web-app benchmark made by the Chrome, Safari and Firefox teams.",
    unit: "points",
    digits: 1,
    higherIsBetter: true,
    measure: { more: "higher than", less: "lower than" },
    rows: [{ label: "Score", key: "speedometer" }],
  },
  {
    id: "new-window",
    title: "New window → on screen",
    note: "From ⌘N to the new window on screen.",
    unit: "ms",
    digits: 0,
    measure: time,
    rows: [{ label: "New window", key: "newWindow" }],
  },
];

export function stat(key: MetricKey, browser: BrowserId): Stat | null {
  return (data[key] as Record<BrowserId, Stat | null>)[browser];
}

/** A value with its unit: "953 MB", "0.28%". */
export function withUnit(v: number, digits: number, unit: string) {
  return unit === "%" ? `${format(v, digits)}%` : `${format(v, digits)} ${unit}`;
}

export function format(v: number, digits: number) {
  return v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** "11×", "3.2×", "2×" from twice up; "47%" below. `better` is the better value, `worse` the other. */
export function margin(better: number, worse: number, higherIsBetter = false) {
  const ratio = higherIsBetter ? better / worse : worse / better;
  if (ratio >= 2) {
    const r = ratio >= 10 ? Math.round(ratio).toString() : (Math.round(ratio * 10) / 10).toString();
    return { text: `${r}×`, isRatio: true };
  }
  const pct = Math.round(higherIsBetter ? (ratio - 1) * 100 : (1 - better / worse) * 100);
  return { text: `${pct}%`, isRatio: false };
}

function better(a: number, b: number, higherIsBetter?: boolean) {
  return higherIsBetter ? a > b : a < b;
}

/** Cra's place in a row, 1 to 4. */
export function rank(key: MetricKey, higherIsBetter?: boolean) {
  const cra = stat(key, "cra")!.median;
  return 1 + browsers.filter((b) => b.id !== "cra" && better(stat(key, b.id)?.median ?? NaN, cra, higherIsBetter)).length;
}

/**
 * A card's claim, from its first row: the rival Cra beats by the most leads ("11× faster than Dia"), the closest
 * rival Cra still beats comes under it, and every rival that beats Cra in any row gets a line of its own.
 */
export function claim(card: BenchCard) {
  const lead = card.rows[0];
  const cra = stat(lead.key, "cra")!.median;
  const rivals = browsers
    .filter((b) => b.id !== "cra")
    .map((b) => ({ ...b, v: stat(lead.key, b.id)?.median }))
    .filter((r): r is typeof r & { v: number } => r.v != null);
  const beaten = rivals
    .filter((r) => better(cra, r.v, card.higherIsBetter))
    .sort((a, b) => (card.higherIsBetter ? a.v - b.v : b.v - a.v));
  const headline = beaten[0] ? { ...margin(cra, beaten[0].v, card.higherIsBetter), rival: beaten[0].name } : null;
  const closest = beaten.length > 1 ? beaten[beaten.length - 1] : null;
  const sub = closest ? { ...margin(cra, closest.v, card.higherIsBetter), rival: closest.name } : null;
  const losses = card.rows.flatMap((row) => {
    const c = stat(row.key, "cra")!.median;
    return browsers
      .filter((b) => b.id !== "cra")
      .flatMap((b) => {
        const v = stat(row.key, b.id)?.median;
        if (v == null) return [];
        const row1 = card.rows.length > 1 ? row.label : null;
        // Equal as shown is a tie, whichever way the unrounded medians fall.
        if (format(v, card.digits) === format(c, card.digits)) return [{ rival: b.name, row: row1, theirs: v, ours: c, tie: true }];
        return better(v, c, card.higherIsBetter) ? [{ rival: b.name, row: row1, theirs: v, ours: c, tie: false }] : [];
      });
  });
  return { headline, sub, losses, rank: rank(lead.key, card.higherIsBetter) };
}

export const benchmarksPage = {
  eyebrow: "Benchmarks",
  title: "How Cra compares",
  lede: "Cra against Helium, Arc and Dia on the same Mac, each measured from outside the browser in the same way. Every number is the median of five runs.",
  measuredOn: "16 November 2026",
  methodHref: "https://github.com/VictorKildahl/cra/tree/main/scripts/perf/xbench#readme",
  smallPrint: [
    "MacBook Pro (M2 Max, 32 GB), macOS 26.7.2, on power, on its built-in display, with no other browser open.",
    "Each run starts a fresh copy of the browser’s profile in a 1440 × 900 window and loads a local test page. The browsers could reach only that local server, so nothing synced or updated during a run.",
    "Every figure is a median, so one lucky run doesn’t count. Hover a number for its range.",
    "Not measured: power, and launch to a restored page painted.",
  ],
} as const;
