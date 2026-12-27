import { IntentLink } from "@/components/site/intent-link";
import type { ReactNode } from "react";
import { cn } from "cn";
import type { Icon, PageLink } from "@/components/site/visual-page";

/*
 * Extra pieces for the two trust pages (/privacy and /security), on top of visual-page.tsx:
 * copy with links in it, hairline cards whose words can hold links and a status, and a
 * two-column table drawn as a card. They match FactGrid's look, so the pages stay siblings
 * of /move-from-arc.
 */

const linkClass = "underline decoration-black/25 underline-offset-[3px] transition-colors hover:text-black hover:decoration-current";

/** A link that leaves the site in a new tab and stays inside it otherwise. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return href.startsWith("/") || href.startsWith("#") ? (
    <IntentLink href={href} className={cn(linkClass, className)}>
      {children}
    </IntentLink>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={cn(linkClass, className)}>
      {children}
    </a>
  );
}

/** Copy from the content files: `code` spans and [label](href) links. Long code wraps instead of widening the page. */
export function Text({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded-[6px] bg-black/[0.05] px-[0.4em] py-[0.1em] font-mono text-[0.85em] [overflow-wrap:anywhere] text-black/75">
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <TextLink key={i} href={link[2]}>
              {link[1]}
            </TextLink>
          );
        }
        return part;
      })}
    </>
  );
}

export type Card = {
  icon: Icon;
  title: string;
  body: string | readonly string[];
  /** A small caption above the title, such as where a request goes. */
  tag?: string;
  /** A status or other badge at the top right. */
  badge?: ReactNode;
  id?: string;
  /** Makes the whole card a link, as the security page's "At a glance" does. */
  href?: string;
  muted?: boolean;
};

/** FactGrid's hairline cards, with room for links, a tag, a badge and more than one paragraph. */
export function CardGrid({ items, columns = 3, className }: { items: readonly Card[]; columns?: 2 | 3 | 4; className?: string }) {
  return (
    <ul
      className={cn(
        "grid gap-[10px] md:gap-[14px]",
        columns === 2 ? "md:grid-cols-2" : "sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.title} id={item.id} className="flex scroll-mt-[120px]">
          {item.href ? (
            <IntentLink
              href={item.href}
              className="group flex w-full rounded-[14px] border-[0.5px] border-black/20 bg-white/70 transition-colors duration-200 hover:border-black/35 hover:bg-white"
            >
              <CardInner {...item} />
            </IntentLink>
          ) : (
            <div className={cn("flex w-full rounded-[14px] border-[0.5px]", item.muted ? "border-dashed border-black/20" : "border-black/20 bg-white/70")}>
              <CardInner {...item} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function CardInner({ icon: Icon, title, body, tag, badge, muted }: Card) {
  const paragraphs = typeof body === "string" ? [body] : body;
  return (
    <span className="flex w-full gap-[14px] p-[18px] md:p-[20px]">
      <span
        className={cn(
          "flex size-[36px] shrink-0 items-center justify-center rounded-[10px]",
          muted ? "bg-black/[0.03] text-black/35" : "bg-black/[0.05] text-black/70",
        )}
      >
        <Icon className="size-[18px]" strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-[4px]">
        {tag ? <span className="font-mono text-[11.5px] tracking-[0.04em] text-black/40 uppercase">{tag}</span> : null}
        <span className="flex items-start justify-between gap-[10px]">
          <span className={cn("text-[16px] leading-[1.35] font-medium", muted ? "text-black/55" : "text-black/85")}>{title}</span>
          {badge ? <span className="-mt-[1px] shrink-0">{badge}</span> : null}
        </span>
        {paragraphs.map((p) => (
          <span key={p} className="block text-[15px] leading-[1.5] text-pretty text-black/55">
            <Text text={p} />
          </span>
        ))}
      </span>
    </span>
  );
}

/** A two-column table drawn as a hairline card: a name on the left, what it is on the right. Stacks on phones. */
export function InfoTable({ rows, className }: { rows: readonly { term: string; body: string }[]; className?: string }) {
  return (
    <dl className={cn("overflow-hidden rounded-[14px] border-[0.5px] border-black/20 bg-white/70", className)}>
      {rows.map((r) => (
        <div key={r.term} className="grid gap-[4px] border-t-[0.5px] border-black/10 px-[18px] py-[14px] first:border-t-0 sm:grid-cols-[minmax(0,10.5rem)_minmax(0,1fr)] sm:gap-[18px]">
          <dt className="text-[15px] leading-[1.45] font-medium text-black/80">
            <Text text={r.term} />
          </dt>
          <dd className="text-[15px] leading-[1.5] text-pretty text-black/55">
            <Text text={r.body} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A small caption heading over a grid or table, as /move-from-arc's "What comes across". */
export function GridCaption({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn("caption text-black/45", className)}>{children}</h3>;
}

/** The dashed box the guides end on, for a page's last word: a heading, copy and pill links. */
export function DashedBox({ id, title, children, className }: { id?: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section
      id={id}
      className={cn(
        "flex scroll-mt-[120px] flex-col items-center rounded-[12px] border border-dashed border-black/25 px-[20px] py-[44px] text-center md:px-[48px] md:py-[56px]",
        className,
      )}
    >
      <h2 className="h2-display max-w-[20ch] text-balance">{title}</h2>
      <div className="mt-[16px] flex max-w-[56ch] flex-col items-center gap-[12px] text-[17px] leading-[1.55] text-pretty text-black/60">{children}</div>
    </section>
  );
}

export type { Icon, PageLink };
