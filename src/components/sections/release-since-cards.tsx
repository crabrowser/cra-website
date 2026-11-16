import { Check } from "lucide-react";
import { cn } from "cn";
import { format, margin, withUnit } from "@/content/benchmarks";
import since0144 from "@/content/release-bench/0.1.44.json";
import { anton, Bar, inkLook, Name } from "./benchmark-cards";

/**
 * Cra against its own earlier release, in the benchmark cards' look, for a release's notes only: the site's
 * benchmark pages compare Cra with other browsers, never with itself (Victor, 16 Nov 2026). The numbers come from
 * the bench (tosite.py writes src/content/release-bench/<version>.json), never typed.
 */
type Stat = { median: number; min: number; max: number; n: number };
type Bench = { from: string } & Record<string, { before: Stat | null; now: Stat | null } | string>;

const benches: Record<string, Bench> = { "0.1.44": since0144 as Bench };

type Row = { key: string; label: string };
type SinceCardSpec = {
  id: string;
  title: string;
  unit: string;
  digits: number;
  /** How the newer release's lead reads: "less memory than". */
  more: string;
  rows: readonly Row[];
  wide?: boolean;
};

const specs: readonly SinceCardSpec[] = [
  {
    id: "memory",
    title: "Memory",
    unit: "MB",
    digits: 0,
    more: "less memory than",
    rows: [
      { key: "mem1", label: "1 tab" },
      { key: "mem10", label: "10 tabs" },
      { key: "mem20", label: "20 tabs" },
      { key: "memBack", label: "Back to 1 tab" },
    ],
    wide: true,
  },
  { id: "new-tab", title: "New tab → first paint", unit: "ms", digits: 0, more: "faster than", rows: [{ key: "newTab", label: "New tab" }] },
  { id: "tab-switch", title: "Tab switch → shown", unit: "ms", digits: 0, more: "faster than", rows: [{ key: "tabSwitch", label: "Tab switch" }] },
  {
    id: "idle-wakeups",
    title: "Idle wakeups",
    unit: "/s",
    digits: 1,
    more: "fewer wakeups than",
    rows: [
      { key: "wake1", label: "1 tab" },
      { key: "wake20", label: "20 tabs" },
    ],
    wide: true,
  },
  {
    id: "idle-cpu",
    title: "Idle CPU",
    unit: "%",
    digits: 2,
    more: "less CPU than",
    rows: [
      { key: "cpu1", label: "1 tab" },
      { key: "cpu20", label: "20 tabs" },
    ],
    wide: true,
  },
];

function pair(bench: Bench, key: string) {
  const v = bench[key];
  return typeof v === "string" || !v?.before || !v.now ? null : { before: v.before, now: v.now };
}

function change(before: number, now: number) {
  const c = Math.round(((now - before) / before) * 100);
  return `${c > 0 ? "+" : c < 0 ? "−" : ""}${Math.abs(c)}%`;
}

function SinceCard({ bench, version, spec }: { bench: Bench; version: string; spec: SinceCardSpec }) {
  const look = inkLook;
  const lead = pair(bench, spec.rows[0].key);
  if (!lead) return null;
  const head = margin(lead.now.median, lead.before.median);
  const second = spec.rows[1] ? pair(bench, spec.rows[1].key) : null;
  const isTable = spec.rows.length > 1;
  return (
    <article className={cn("flex flex-col gap-[14px] p-[18px] md:p-[20px]", look.card, spec.wide && "md:col-span-2")}>
      <header className="flex items-start justify-between gap-[12px]">
        <h3 className={cn("max-w-[22ch]", look.title)}>{spec.title}</h3>
        <Check className={cn("size-[20px] shrink-0", look.check)} strokeWidth={2.5} aria-label={`Better than ${bench.from}`} />
      </header>
      <div className={cn("flex flex-1 flex-col gap-[16px]", isTable && "md:grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-[24px]")}>
        <div className="flex flex-col">
          {isTable ? <p className={cn("mb-[6px]", look.caption)}>{spec.rows[0].label}</p> : null}
          <p className={look.big} style={look.bigStyle}>{head.text}</p>
          <p className={cn("mt-[6px]", look.claim)}>
            {spec.more} Cra {bench.from}
          </p>
          {second ? (
            <p className={cn("mt-[2px]", look.sub)}>
              {margin(second.now.median, second.before.median).text} {spec.more.split(" than")[0]} with {spec.rows[1].label}
            </p>
          ) : null}
        </div>
        {isTable ? (
          <table className="w-full self-start border-collapse">
            <thead>
              <tr className={cn("border-b", look.rule)}>
                <th className={cn("py-[6px] text-left font-normal", look.caption)}>{spec.unit}</th>
                <th className="py-[6px] pl-[8px] text-right font-normal">
                  <Name id="cra" name={bench.from} size={14} className={cn("justify-end", look.name)} />
                </th>
                <th className="py-[6px] pl-[8px] text-right font-normal">
                  <Name id="cra" name={version} size={14} className={cn("justify-end", look.nameCra)} />
                </th>
                <th className={cn("py-[6px] pl-[8px] text-right font-normal", look.name)}>Change</th>
              </tr>
            </thead>
            <tbody>
              {spec.rows.map((r) => {
                const p = pair(bench, r.key);
                if (!p) return null;
                return (
                  <tr key={r.key} className={cn("border-b last:border-0", look.rule)}>
                    <td className={cn("py-[6px] pr-[8px] text-[14px]", look.claim, "text-[14px]")}>{r.label}</td>
                    <td className="py-[6px] pl-[8px] text-right">
                      <span className={cn("font-mono text-[12.5px] tabular-nums", look.value)}>{format(p.before.median, spec.digits)}</span>
                    </td>
                    <td className="py-[6px] pl-[8px] text-right">
                      <span className={cn("inline-block pb-[3px] font-mono text-[12.5px] tabular-nums", look.valueCra, look.best)}>
                        {format(p.now.median, spec.digits)}
                      </span>
                    </td>
                    <td className="py-[6px] pl-[8px] text-right">
                      <span className={cn("font-mono text-[12.5px] tabular-nums", look.valueCra)}>{change(p.before.median, p.now.median)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <ul className="mt-auto flex flex-col gap-[8px]">
            {[
              { name: bench.from, s: lead.before, isNow: false },
              { name: version, s: lead.now, isNow: true },
            ].map((r) => (
              <li key={r.name} className="flex flex-col gap-[4px]">
                <div className="flex items-baseline justify-between">
                  <Name id="cra" name={r.name} className={r.isNow ? look.nameCra : look.name} />
                  <span className={r.isNow ? look.valueCra : look.value}>{withUnit(r.s.median, spec.digits, spec.unit)}</span>
                </div>
                <Bar look={look} isCra={r.isNow} width={(r.s.median / Math.max(lead.before.median, lead.now.median)) * 100} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** The whole comparison for a release, with its small print. */
export function ReleaseSinceGrid({ version }: { version: string }) {
  const bench = benches[version];
  if (!bench) return null;
  const speed = pair(bench, "speedometer");
  return (
    <div className={anton.variable}>
      <div className="grid gap-[12px] md:grid-cols-2 xl:grid-cols-4">
        {specs.map((s) => (
          <SinceCard key={s.id} bench={bench} version={version} spec={s} />
        ))}
      </div>
      <p className="mt-[14px] font-mono text-[11px] leading-[1.6] tracking-[0.06em] text-black/50 uppercase">
        Same MacBook Pro, same bench · Cra {bench.from}: median of 3 runs on the built-in display · {version}: median of 5
        {speed
          ? ` · Speedometer 3.1 went the other way: ${format(speed.before.median, 1)} → ${format(speed.now.median, 1)} points`
          : ""}
      </p>
    </div>
  );
}
