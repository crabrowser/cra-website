import { Check, Minus } from "lucide-react";
import { cn } from "cn";
import { rowGroups, rows, type Cell, type Rival, type Value } from "@/content/compare";

/** One cell: a tick, a dash, a half mark for "partly", or a short phrase. Cra's ticks are black. */
export function Mark({ value, cra }: { value: Cell; cra?: boolean }) {
  if (value === "partial")
    return (
      <span
        aria-label="Partly"
        className="flex size-[24px] items-center justify-center rounded-full border-[1.5px] border-black/25 bg-[linear-gradient(90deg,rgb(0_0_0/0.18)_50%,transparent_50%)]"
      />
    );
  if (typeof value === "string")
    return <span className={cn("text-[13px] leading-[1.3] text-balance md:text-[14px]", cra ? "text-black/80" : "text-black/60")}>{value}</span>;
  if (!value) return <Minus aria-label="No" className="size-[16px] text-black/30" strokeWidth={2} />;
  return (
    <span aria-label="Yes" className={cn("flex size-[24px] items-center justify-center rounded-full", cra ? "bg-black text-white" : "bg-black/[0.07] text-black/70")}>
      <Check className="size-[14px]" strokeWidth={2.5} />
    </span>
  );
}

function CellWithNote({ v, cra }: { v: Value; cra?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-[4px] text-center">
      <Mark value={v.value} cra={cra} />
      {v.note ? <span className="hidden text-[12px] leading-[1.35] text-pretty text-black/45 md:block">{v.note}</span> : null}
    </span>
  );
}

const cols = "grid grid-cols-[minmax(0,1fr)_76px_76px] items-start gap-x-[8px] md:grid-cols-[minmax(0,1fr)_190px_190px] md:gap-x-[20px]";

/** The rival and Cra, row by row, in one hairline table like /arc-alternative's. */
export function CompareTable({ rival }: { rival: Rival }) {
  return (
    <div className="overflow-hidden rounded-[14px] border-[0.5px] border-black/20 bg-white/70">
      <div className={cn(cols, "items-center border-b-[0.5px] border-black/15 px-[16px] py-[14px] md:px-[28px]")}>
        <span />
        <BrowserLabel name={rival.name} icon={`/mockups/browsers/${rival.icon}.png`} />
        <BrowserLabel name="Cra" icon="/mockups/app-icons/segments.png" />
      </div>
      {rowGroups.map((group) => (
        <div key={group.id}>
          <p className="caption border-b-[0.5px] border-black/10 bg-black/[0.025] px-[16px] py-[10px] text-black/45 md:px-[28px]">{group.title}</p>
          <ul className="divide-y-[0.5px] divide-black/10">
            {rows
              .filter((r) => r.group === group.id)
              .map((row) => {
                const theirs = rival.values[row.key];
                return (
                  <li key={row.key} className={cn(cols, "px-[16px] py-[16px] md:px-[28px] md:py-[18px]")}>
                    <span className="flex min-w-0 flex-col gap-[3px] pt-[2px]">
                      <span className="text-[16px] leading-[1.35] font-medium text-black/85 md:text-[17px]">{row.label}</span>
                      {theirs.note || row.cra.note ? (
                        <span className="text-[13px] leading-[1.45] text-pretty text-black/50 md:hidden">
                          {[theirs.note && `${rival.name}: ${theirs.note}`, row.cra.note && `Cra: ${row.cra.note}`].filter(Boolean).join(" ")}
                        </span>
                      ) : null}
                    </span>
                    <CellWithNote v={theirs} />
                    <CellWithNote v={row.cra} cra />
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function BrowserLabel({ name, icon, size = 28 }: { name: string; icon: string; size?: number }) {
  return (
    <span className="flex flex-col items-center gap-[6px] md:flex-row md:justify-center md:gap-[10px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" src={icon} alt="" width={size} height={size} className="shrink-0" />
      <span className="caption text-black/60">{name}</span>
    </span>
  );
}
