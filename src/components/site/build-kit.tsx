import { FileText, Folder } from "lucide-react";
import { cn } from "cn";
import { Text } from "@/components/site/trust-kit";

/*
 * Pieces for /build on top of visual-page.tsx and trust-kit.tsx: a Terminal window
 * drawn in HTML, so its commands stay real text you can select and copy, and they
 * wrap inside the window instead of widening the page on a phone; and the
 * environment variables as hairline cards.
 */

/** A shell line: a command after the prompt, or a dim `#` comment above one. */
export type TerminalLine = { command: string } | { comment: string };

/** A dark macOS Terminal window with its traffic lights and title, for a card's art. */
export function TerminalWindow({ lines, title = "Terminal", className }: { lines: readonly TerminalLine[]; title?: string; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] bg-[#1c1d21] shadow-[0_0_0_0.5px_rgb(0_0_0/0.22),0_18px_50px_rgb(0_0_0/0.22)]",
        className,
      )}
    >
      <div className="relative flex h-[38px] items-center justify-center">
        <span aria-hidden className="absolute top-1/2 left-[14px] flex -translate-y-1/2 gap-[8px]">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} className="size-[12px] rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.12)]" style={{ background: c }} />
          ))}
        </span>
        <span className="text-[12px] font-semibold text-white/50">{title}</span>
      </div>
      <pre className="min-h-[132px] px-[18px] pt-[6px] pb-[20px] font-mono text-[13px] leading-[1.65] whitespace-pre-wrap text-white/85 [overflow-wrap:anywhere] md:text-[13.5px]">
        <code>
          {lines.map((l, i) =>
            "comment" in l ? (
              <span key={i} className={cn("block text-white/40", i > 0 && "mt-[10px]")}>
                # {l.comment}
              </span>
            ) : (
              <span key={i} className="block pl-[2ch] -indent-[2ch]">
                <span aria-hidden className="text-[#7ee2a2] select-none">
                  ${" "}
                </span>
                {l.command}
              </span>
            ),
          )}
        </code>
      </pre>
    </div>
  );
}

/** The grey art card with a Terminal window sitting in it. */
export function TerminalCard({ lines, title }: { lines: readonly TerminalLine[]; title?: string }) {
  return (
    <div className="relative w-full overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#f2f2f0,#ebebe8)] p-[18px] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.05)] sm:p-[32px] md:px-[36px] md:py-[48px]">
      <TerminalWindow lines={lines} title={title} />
    </div>
  );
}

/** Each environment variable as a hairline card: its name, its default and what it does. */
export function EnvGrid({ items, className }: { items: readonly { name: string; fallback: string; purpose: string }[]; className?: string }) {
  return (
    <ul className={cn("grid gap-[10px] md:grid-cols-2 md:gap-[14px]", className)}>
      {items.map((v) => (
        <li key={v.name} className="flex flex-col gap-[10px] rounded-[14px] border-[0.5px] border-black/20 bg-white/70 p-[18px] md:p-[22px]">
          <span className="flex flex-wrap items-center justify-between gap-[8px]">
            <code className="font-mono text-[15px] font-medium text-black/85">{v.name}</code>
            <span className="flex items-center gap-[6px] rounded-full border-[0.5px] border-black/15 bg-white px-[10px] py-[2px] text-[12.5px] text-black/55">
              Default
              <span className="text-black/80">
                <Text text={v.fallback} />
              </span>
            </span>
          </span>
          <span className="text-[15px] leading-[1.5] text-pretty text-black/60">
            <Text text={v.purpose} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The repository's top folders as a Finder-like list: an icon, the path and what lives there. Stacks on phones. */
export function RepoList({ rows, className }: { rows: readonly { path: string; body: string }[]; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] border-[0.5px] border-black/20 bg-white/70", className)}>
      <div className="flex h-[40px] items-center gap-[8px] border-b-[0.5px] border-black/10 bg-black/[0.025] px-[18px] text-[13px] font-medium text-black/60">
        <Folder className="size-[15px] fill-[#7dbcf8] text-[#4a9ff5]" strokeWidth={1.4} />
        cra
      </div>
      <dl>
        {rows.map((r) => {
          const Icon = /\.[a-z]+$/.test(r.path) ? FileText : Folder;
          return (
            <div
              key={r.path}
              className="grid gap-[4px] border-t-[0.5px] border-black/10 px-[18px] py-[14px] first:border-t-0 sm:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] sm:gap-[18px]"
            >
              <dt className="flex min-w-0 items-start gap-[10px] font-mono text-[13.5px] leading-[1.6] text-black/80">
                <Icon
                  className={cn("mt-[3px] size-[15px] shrink-0", Icon === Folder ? "fill-[#7dbcf8] text-[#4a9ff5]" : "text-black/40")}
                  strokeWidth={1.4}
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{r.path}</span>
              </dt>
              <dd className="text-[15px] leading-[1.5] text-pretty text-black/55 sm:pl-0 pl-[25px]">{r.body}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
