import { IntentLink } from "@/components/site/intent-link";
import type { ComponentType, ReactNode } from "react";
import { cn } from "cn";
import { InlineCode } from "@/components/site/status-pill";

/*
 * The pieces the reading pages (/move-from-arc, /arc-alternative, /privacy, /security,
 * /roadmap) are built from, so they look like the landing page instead of a wall of text:
 * the grey art card from /download/thanks, the hairline cards from the home page's
 * features, the pill links from its "See every feature" button and the +/− fold-out
 * from the thanks page's questions. Long detail goes in a fold-out, not the page.
 */

export type PageLink = { label: string; href: string };
export type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

/** The grey gradient card a mockup sits in, as on /download/thanks. */
export function ArtCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#f2f2f0,#ebebe8)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.05)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A centred serif heading for a band of the page, with an optional caption above and a line below. */
export function BandHeading({ eyebrow, title, lede, className }: { eyebrow?: string; title: string; lede?: string; className?: string }) {
  return (
    <div className={cn("mx-auto flex max-w-[720px] flex-col items-center text-center", className)}>
      {eyebrow ? <p className="caption text-black/45">{eyebrow}</p> : null}
      <h2 className={cn("h2-display max-w-[22ch] text-balance", eyebrow && "mt-[14px]")}>{title}</h2>
      {lede ? <p className="p2-body mt-[16px] max-w-[52ch] text-pretty text-black/60">{lede}</p> : null}
    </div>
  );
}

/**
 * One step or one idea: words on one side, a picture on the other, swapping sides
 * row by row. On phones the picture comes first, like the thanks page.
 */
export function StepRow({
  number,
  eyebrow,
  title,
  children,
  art,
  flip = false,
  id,
}: {
  number?: number;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  art: ReactNode;
  flip?: boolean;
  id?: string;
}) {
  return (
    <section id={id} className="grid scroll-mt-[120px] items-center gap-[28px] md:grid-cols-2 md:gap-[56px] lg:gap-[80px]">
      <div className={cn("min-w-0", flip && "md:order-2")}>{art}</div>
      <div className={cn("flex min-w-0 flex-col gap-[16px]", flip && "md:order-1")}>
        {number !== undefined || eyebrow ? (
          <p className="flex items-center gap-[12px] text-black/45">
            {number !== undefined ? (
              <span className="flex size-[30px] items-center justify-center rounded-full bg-black text-[14px] font-medium text-white tabular-nums">
                {number}
              </span>
            ) : null}
            {eyebrow ? <span className="caption">{eyebrow}</span> : null}
          </p>
        ) : null}
        <h2 className="font-serif text-[34px] leading-[1.05] tracking-[-0.02em] text-black/85 md:text-[40px]">{title}</h2>
        <div className="flex flex-col gap-[14px] text-[17px] leading-[1.55] text-pretty text-black/60 [&_strong]:font-medium [&_strong]:text-black/85">
          {children}
        </div>
      </div>
    </section>
  );
}

/** Plain text with `code` spans, the way the content files write commands and menu paths. */
export function Rich({ text }: { text: string }) {
  return <InlineCode text={text} />;
}

/** A grid of small hairline cards, each an icon, a title and a line. */
export function FactGrid({
  items,
  columns = 3,
  className,
}: {
  items: readonly { icon: Icon; title: string; body?: string; muted?: boolean }[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-[10px] sm:grid-cols-2 md:gap-[14px]",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {items.map(({ icon: Icon, title, body, muted }) => (
        <li
          key={title}
          className={cn(
            "flex gap-[14px] rounded-[14px] border-[0.5px] p-[18px] md:p-[20px]",
            muted ? "border-dashed border-black/20" : "border-black/20 bg-white/70",
          )}
        >
          <span
            className={cn(
              "flex size-[36px] shrink-0 items-center justify-center rounded-[10px]",
              muted ? "bg-black/[0.03] text-black/35" : "bg-black/[0.05] text-black/70",
            )}
          >
            <Icon className="size-[18px]" strokeWidth={1.75} />
          </span>
          <span className="flex min-w-0 flex-col gap-[3px]">
            <span className={cn("text-[16px] leading-[1.35] font-medium", muted ? "text-black/55" : "text-black/85")}>{title}</span>
            {body ? (
              <span className="text-[15px] leading-[1.45] text-pretty text-black/55">
                <InlineCode text={body} />
              </span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The thanks page's +/− fold-out, for detail most readers skip. Works without JavaScript. */
export function MoreDetail({ summary, children, className }: { summary: string; children: ReactNode; className?: string }) {
  return (
    <details className={cn("group border-b border-black/10", className)}>
      <summary className="relative flex min-h-[44px] cursor-pointer list-none items-center py-[10px] pl-[24px] text-[16px] leading-[24px] text-black/70 transition-colors hover:text-black [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="absolute top-1/2 left-0 size-[12px] -translate-y-1/2 transition-transform duration-200 group-open:rotate-45">
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-black/40" />
          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-black/40" />
        </span>
        {summary}
      </summary>
      <div className="flex flex-col gap-[10px] pb-[24px] pl-[24px] text-[16px] leading-[1.55] text-pretty text-black/60">{children}</div>
    </details>
  );
}

/** A bulleted list inside a fold-out or a step, with `code` spans. */
export function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-[6px]">
      {items.map((item) => (
        <li key={item} className="relative pl-[18px] before:absolute before:top-[0.7em] before:left-[2px] before:size-[5px] before:rounded-full before:bg-black/25">
          <InlineCode text={item} />
        </li>
      ))}
    </ul>
  );
}

/** Grey pill links with an arrow, like the home page's "See every feature". */
export function PillLinks({ links, className }: { links: readonly PageLink[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-[8px]", className)}>
      {links.map((l) => {
        const inner = (
          <>
            {l.label}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-[4px]">→</span>
          </>
        );
        const cls =
          "group flex h-[35px] items-center gap-[10px] rounded-[20px] bg-light-grey px-[18px] text-[15px] text-black/80 transition-colors duration-300 hover:bg-[#e4e4e4]";
        return l.href.startsWith("/") || l.href.startsWith("#") ? (
          <IntentLink key={l.href} href={l.href} className={cls}>
            {inner}
          </IntentLink>
        ) : (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={cls}>
            {inner}
          </a>
        );
      })}
    </div>
  );
}

/** A row of big figures with a caption under each, for a page's headline facts. */
export function StatRow({ items, className }: { items: readonly { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={cn("grid gap-[10px] md:gap-[14px]", items.length === 3 ? "grid-cols-3" : "grid-cols-2 lg:grid-cols-4", className)}>
      {items.map((s) => (
        <div key={s.label} className="flex flex-col gap-[6px] rounded-[14px] border-[0.5px] border-black/20 bg-white/70 p-[18px] md:p-[22px]">
          <dt className="order-2 text-[14px] leading-[1.4] text-pretty text-black/55">{s.label}</dt>
          <dd className="order-1 font-serif text-[40px] leading-none tracking-[-0.02em] text-black/85 md:text-[48px]">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
