import { IntentLink } from "@/components/site/intent-link";
import { cn } from "cn";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { SheetPicture } from "@/components/site/avatars";
import loveSheet from "@/content/sheets/love.json";
import { homeLove, love, lovePage, loveSources, type Love, type LoveSource } from "@/content/love";

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** The source's mark, 14px, in the text colour. */
function SourceMark({ source, className }: { source: LoveSource; className?: string }) {
  const props = { viewBox: "0 0 24 24", "aria-hidden": true, className: cn("size-[14px] shrink-0", className), fill: "currentColor" } as const;
  switch (source) {
    case "x":
      return (
        <svg {...props}>
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
        </svg>
      );
    case "reddit":
      return (
        <svg {...props}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5.8 11.3c.03.2.04.4.04.6 0 2.9-3.03 5.25-6.84 5.25S4.16 16.8 4.16 13.9c0-.2.02-.4.05-.6a1.6 1.6 0 1 1 1.77-2.6 8.4 8.4 0 0 1 4.52-1.42l.86-4.03a.34.34 0 0 1 .4-.26l2.83.6a1.12 1.12 0 1 1-.12.55l-2.53-.53-.77 3.66a8.36 8.36 0 0 1 4.45 1.42 1.6 1.6 0 1 1 2.18 2.6ZM9 13.5a1.12 1.12 0 1 0 0-2.25 1.12 1.12 0 0 0 0 2.25Zm5.98 2.38a.3.3 0 0 0-.42-.42c-.55.55-1.6.74-2.56.74s-2.01-.19-2.56-.74a.3.3 0 0 0-.42.42c.73.73 2.06.9 2.98.9s2.25-.17 2.98-.9ZM15 13.5a1.12 1.12 0 1 0 0-2.25 1.12 1.12 0 0 0 0 2.25Z" />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.22.72-.5v-1.85c-2.92.64-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.66-1.4-2.33-.27-4.79-1.17-4.79-5.2 0-1.15.41-2.08 1.08-2.82-.1-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10 10 0 0 1 5.26 0c2-1.36 2.88-1.08 2.88-1.08.58 1.45.21 2.52.1 2.79.68.74 1.09 1.67 1.09 2.82 0 4.04-2.46 4.93-4.8 5.19.38.33.71.97.71 1.96v2.9c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5Z" />
        </svg>
      );
    default:
      // Reviews and articles: a speech mark.
      return (
        <svg {...props}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.42-1.3.07-1.3-.6V16A2.5 2.5 0 0 1 4 13.5v-8Z" />
        </svg>
      );
  }
}

function Avatar({ item }: { item: Love }) {
  if (item.avatar) {
    return <SheetPicture sheet={loveSheet} name={item.avatar} fallback={item.avatar} alt="" size={36} className="rounded-full bg-black/5 ring-1 ring-black/8" />;
  }
  const initial = item.name.replace(/^u\//, "").replace(/[^\p{L}\p{N}]/gu, "").charAt(0).toUpperCase() || "·";
  return (
    <span aria-hidden className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-hero-pale text-[15px] font-medium text-hero">
      {initial}
    </span>
  );
}

/** One quote: the words first, then who said it, where and when. The card opens the original. */
export function LoveCard({ item }: { item: Love }) {
  // X people go by their handle, GitHub people too unless it is already their name;
  // everyone else by where they said it.
  const showHandle = item.handle && (item.source === "x" || (item.source === "github" && item.handle !== item.name));
  const byline = showHandle ? `@${item.handle}` : (item.where ?? loveSources[item.source]);
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener"
      className="group mb-[14px] flex flex-col gap-[16px] rounded-[14px] border-[0.5px] border-black/20 bg-white/60 px-[20px] py-[20px] transition-[border-color,box-shadow] duration-300 hover:border-black/40 hover:shadow-asset focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <blockquote className="text-[15px] leading-[1.55] whitespace-pre-line text-pretty break-words text-black/80 md:text-[16px]">{item.text}</blockquote>
      <div className="flex items-center gap-[12px]">
        <Avatar item={item} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-[14px] leading-[18px] font-medium text-black/85">{item.name}</span>
          <span className="truncate text-[13px] leading-[18px] text-black/50">{byline}</span>
        </div>
        <span className="flex shrink-0 flex-col items-end gap-[2px] text-[12px] leading-[16px] text-black/45">
          <span className="flex items-center gap-[5px]" title={loveSources[item.source]}>
            <SourceMark source={item.source} className="text-black/55 transition-colors group-hover:text-black/85" />
            <span className="sr-only">{loveSources[item.source]}</span>
          </span>
          <time dateTime={item.date}>{day.format(new Date(item.date))}</time>
        </span>
      </div>
    </a>
  );
}

/** A card's rough height in a 350px column: about 38 characters a line, plus its byline. */
function estimate(item: Love) {
  const lines = item.text.split("\n").reduce((n, para) => n + Math.max(1, Math.ceil(para.length / 38)), 0);
  return lines * 25 + 110;
}

/** Deals the cards into the shortest column, so the wall reads across and the columns end level. */
function deal(items: readonly Love[], count: number) {
  const cols = Array.from({ length: count }, () => ({ height: 0, items: [] as Love[] }));
  for (const item of items) {
    const col = cols.reduce((a, b) => (b.height < a.height ? b : a));
    col.items.push(item);
    col.height += estimate(item) + 14;
  }
  return cols.map((c) => c.items);
}

/**
 * A masonry wall: one column on phones, two on tablets, three from 1024px. Each layout is
 * dealt on the server and the others hidden with CSS, so it needs no script to settle.
 * `phoneLimit` keeps a long wall short on phones, where the cards stack.
 */
export function LoveGrid({ items, phoneLimit, className }: { items: readonly Love[]; phoneLimit?: number; className?: string }) {
  const layouts = [
    { count: 1, className: "flex sm:hidden", items: items.slice(0, phoneLimit) },
    { count: 2, className: "hidden sm:flex lg:hidden", items },
    { count: 3, className: "hidden lg:flex", items },
  ];
  return (
    <div className={className}>
      {layouts.map((layout) => (
        <div key={layout.count} className={cn("items-start gap-[14px]", layout.className)}>
          {deal(layout.items, layout.count).map((col, i) => (
            <div key={i} className="flex min-w-0 flex-1 flex-col">
              {col.map((item) => (
                <LoveCard key={item.id} item={item} />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Home page: the dozen strongest, with a link to the rest. */
export function LoveWall({ id = "love" }: { id?: string }) {
  const { section } = lovePage;
  return (
    <Section id={id}>
      <div className="flex flex-col items-center text-center">
        <p className="caption text-black/50">{section.eyebrow}</p>
        <h2 className="h2-display mt-[16px] max-w-[20ch]">{section.heading}</h2>
      </div>
      <Reveal className="mx-auto mt-[32px] max-w-[1100px] md:mt-[64px]">
        <LoveGrid items={homeLove} phoneLimit={6} />
        <div className="mt-[18px] flex justify-center">
          <IntentLink
            href={lovePage.path}
            className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
          >
            {section.seeAll(love.length)}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
          </IntentLink>
        </div>
      </Reveal>
    </Section>
  );
}
