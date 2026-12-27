import type { CSSProperties, ReactNode } from "react";
import { Anton } from "next/font/google";
import { Check } from "lucide-react";
import { cn } from "cn";
import { benchmarksPage, browsers, cards, claim, format, stat, withUnit, type BenchCard, type BrowserId } from "@/content/benchmarks";

/** How one design option looks. Every option shows the same cards, claims and numbers. */
export type Look = {
  card: string;
  /** Extra classes for a card Cra wins. */
  cardWin?: string;
  title: string;
  /** The big claim: "47%". */
  big: string;
  bigStyle?: CSSProperties;
  claim: string;
  sub: string;
  caption: string;
  badge: string;
  badgeWin: string;
  /** Show a check instead of the "1st of 3" pill when Cra wins. */
  checkOnWin?: boolean;
  check?: string;
  barTrack: string;
  barCra: CSSProperties & { className?: string };
  barRival: CSSProperties & { className?: string };
  barHeight: number;
  name: string;
  nameCra: string;
  value: string;
  valueCra: string;
  rule: string;
  best: string;
  loss: string;
  smallPrint: string;
  link: string;
  /** A table row's label, when the claim's type doesn't suit it. */
  rowLabel?: string;
};

const ordinal = ["1st", "2nd", "3rd", "4th"];

const logos: Record<BrowserId, string> = {
  cra: "/mockups/app-icons/segments.png",
  helium: "/mockups/browsers/helium.png",
  arc: "/mockups/browsers/arc.png",
};

/** A browser's icon and name, as one label. */
export function Name({ id, name, className, size = 16 }: { id: BrowserId; name: string; className: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-[6px]", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" src={logos[id]} alt="" width={size} height={size} className="shrink-0 rounded-[22%]" style={{ width: size, height: size }} />
      {name}
    </span>
  );
}

export function Bar({ look, isCra, width }: { look: Look; isCra: boolean; width: number }) {
  const { className, ...style } = isCra ? look.barCra : look.barRival;
  return (
    <span className={cn("relative block overflow-hidden rounded-full", look.barTrack)} style={{ height: look.barHeight }}>
      <span className={cn("absolute inset-y-0 left-0 rounded-full", className)} style={{ width: `${Math.max(2, width)}%`, ...style }} />
    </span>
  );
}

function Badge({ look, rank }: { look: Look; rank: number }) {
  if (rank === 1 && look.checkOnWin) return <Check className={cn("size-[20px] shrink-0", look.check)} strokeWidth={2.5} aria-label={`Cra 1st of ${browsers.length}`} />;
  return <span className={cn("shrink-0 rounded-[5px] px-[7px] py-[2px] font-mono text-[10px] tracking-[0.06em] uppercase", rank === 1 ? look.badgeWin : look.badge)}>Cra {ordinal[rank - 1]} of {browsers.length}</span>;
}

function Card({ look, card }: { look: Look; card: BenchCard }) {
  const c = claim(card);
  const isTable = card.rows.length > 1;
  return (
    <article className={cn("flex flex-col gap-[14px] p-[18px] md:p-[20px]", look.card, c.rank === 1 && look.cardWin, card.wide && "md:col-span-2")}>
      <header className="flex items-start justify-between gap-[12px]">
        <h3 className={cn("max-w-[22ch]", look.title)}>{card.title}</h3>
        <Badge look={look} rank={c.rank} />
      </header>
      <div className={cn("flex flex-1 flex-col gap-[16px]", isTable && "md:grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-[24px]")}>
        <div className="flex flex-col">
          {isTable ? <p className={cn("mb-[6px]", look.caption)}>{card.rows[0].label}</p> : null}
          {c.headline ? (
            <>
              <p className={look.big} style={look.bigStyle}>{c.headline.text}</p>
              <p className={cn("mt-[6px]", look.claim)}>
                {card.measure.more} {c.headline.rival}
              </p>
              {c.sub ? (
                <p className={cn("mt-[2px]", look.sub)}>
                  {c.sub.text} {card.measure.more} {c.sub.rival}
                </p>
              ) : null}
            </>
          ) : null}
        </div>
        {isTable ? <Table look={look} card={card} /> : <Bars look={look} card={card} />}
      </div>
      {c.losses.length ? (
      <footer className="flex flex-col gap-[4px]">
        {c.losses.map((l) => (
          <p key={`${l.rival}-${l.row}`} className={cn("border-l-2 pl-[10px]", look.loss)}>
            {l.tie
              ? `${l.rival} ties ${l.row ? `at ${l.row.toLowerCase()}` : "it"}: ${withUnit(l.ours, card.digits, card.unit)} each.`
              : `${l.rival} takes ${l.row ? `${l.row.toLowerCase()}: ` : "it: "}${withUnit(l.theirs, card.digits, card.unit)} to Cra’s ${withUnit(l.ours, card.digits, card.unit)}.`}
          </p>
        ))}
      </footer>
      ) : null}
    </article>
  );
}

function Bars({ look, card }: { look: Look; card: BenchCard }) {
  const key = card.rows[0].key;
  const rows = browsers.map((b) => ({ ...b, s: stat(key, b.id) }));
  const max = Math.max(...rows.flatMap((r) => (r.s ? [r.s.median] : [])));
  return (
    <ul className="mt-auto flex flex-col gap-[8px]">
      {rows.map((r) => (
        <li key={r.id} className="flex flex-col gap-[4px]" title={r.s ? `${format(r.s.min, card.digits)}–${format(r.s.max, card.digits)} over ${r.s.n} runs` : undefined}>
          <div className="flex items-baseline justify-between">
            <Name id={r.id} name={r.name} className={r.id === "cra" ? look.nameCra : look.name} />
            <span className={r.id === "cra" ? look.valueCra : look.value}>{r.s ? withUnit(r.s.median, card.digits, card.unit) : "not measured"}</span>
          </div>
          <Bar look={look} isCra={r.id === "cra"} width={r.s ? (r.s.median / max) * 100 : 0} />
        </li>
      ))}
    </ul>
  );
}

function Table({ look, card }: { look: Look; card: BenchCard }) {
  return (
    <table className="w-full self-start border-collapse">
      <thead>
        <tr className={cn("border-b", look.rule)}>
          <th className={cn("py-[6px] text-left font-normal", look.caption)}>{card.unit}</th>
          {browsers.map((b) => (
            <th key={b.id} className="py-[6px] pl-[8px] text-right font-normal">
              <Name id={b.id} name={b.name} size={14} className={cn("justify-end", b.id === "cra" ? look.nameCra : look.name)} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {card.rows.map((row) => {
          const vals = browsers.flatMap((b) => {
            const s = stat(row.key, b.id);
            return s ? [s.median] : [];
          });
          const best = card.higherIsBetter ? Math.max(...vals) : Math.min(...vals);
          return (
            <tr key={row.key} className={cn("border-b last:border-0", look.rule)}>
              <td className={cn("py-[6px] pr-[8px]", look.rowLabel ?? cn(look.claim, "text-[14px]"))}>{row.label}</td>
              {browsers.map((b) => {
                const s = stat(row.key, b.id);
                const isBest = !!s && format(s.median, card.digits) === format(best, card.digits);
                return (
                  <td key={b.id} className="py-[6px] pl-[8px] text-right">
                    <span className={cn("inline-block pb-[3px] font-mono text-[12.5px] tabular-nums", b.id === "cra" ? look.valueCra : look.value, isBest && look.best)}>
                      {s ? format(s.median, card.digits) : "–"}
                    </span>
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function SmallPrint({ look }: { look: Look }) {
  return (
    <aside className={cn("flex flex-col gap-[6px] border-t pt-[14px]", look.smallPrint)}>
      <p className="font-mono text-[11px] tracking-[0.1em] uppercase">The small print</p>
      {benchmarksPage.smallPrint.map((line) => (
        <p key={line} className="text-[12px] leading-[1.45]">{line}</p>
      ))}
      <p className="text-[12px] leading-[1.45]">
        Lower is better everywhere except Speedometer. {browsers.map((b, i) => `${b.name} ${b.version}${i < browsers.length - 1 ? ", " : "."}`).join("")}
      </p>
      <a href={benchmarksPage.methodHref} className={cn("mt-[6px] font-mono text-[11px] tracking-[0.08em] uppercase underline-offset-4 hover:underline", look.link)}>
        How we measure, to run it yourself →
      </a>
    </aside>
  );
}

export function CardGrid({ look, before }: { look: Look; before?: ReactNode }) {
  const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
  return (
    <div className="grid gap-[12px] md:grid-cols-2 xl:grid-cols-4">
      {before}
      {["memory", "launch", "new-tab", "idle-wakeups", "idle-cpu", "tab-switch", "speedometer", "new-window"].map((id) => (
        <Card key={id} look={look} card={byId[id]} />
      ))}
      <SmallPrint look={look} />
    </div>
  );
}

/** Condensed display figures for the ink look's claims. */
export const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });

const hatch = (a: string, b: string) => ({ backgroundImage: `repeating-linear-gradient(-55deg, ${a} 0 3px, ${b} 3px 6px)` });

/** The site's look: warm paper cards, condensed ink figures, hatched bars (chosen 16 Nov 2026). */
export const inkLook: Look = {
  card: "rounded-[12px] border border-black/25 bg-[#fbf8f1] shadow-[0_1px_0_rgb(0_0_0/0.08)]",
  title: "text-[13px] leading-[1.2] font-bold tracking-[-0.01em] text-[#13203f] uppercase",
  big: "font-[family-name:var(--font-anton)] text-[68px] leading-[0.92] text-[#13203f]",
  claim: "text-[16px] leading-[1.25] text-[#13203f]",
  sub: "text-[13px] text-black/55",
  caption: "font-mono text-[11px] tracking-[0.1em] text-black/55 uppercase",
  badge: "border border-black/30 text-black/70",
  badgeWin: "bg-[#13203f] text-white",
  checkOnWin: true,
  check: "text-[#13203f]",
  barTrack: "",
  barCra: hatch("#2f55f0", "#6f8cf7"),
  barRival: hatch("#8c8476", "#bdb5a6"),
  barHeight: 8,
  name: "font-mono text-[11px] font-semibold tracking-[0.08em] text-black/55 uppercase",
  nameCra: "font-mono text-[11px] font-semibold tracking-[0.08em] text-[#2f55f0] uppercase",
  value: "font-mono text-[12.5px] text-black/60",
  valueCra: "font-mono text-[12.5px] font-semibold text-[#13203f]",
  rule: "border-black/15",
  best: "border-b-[3px] border-[#13203f] font-semibold text-[#13203f]",
  loss: "border-[#2f55f0] text-[12.5px] text-black/70",
  smallPrint: "border-black/40 text-black/65",
  link: "text-[#13203f]",
};
