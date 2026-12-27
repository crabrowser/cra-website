"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

export type ReleaseSlide = {
  href: string;
  version: string;
  date: string;
  title: string;
  cover: { src: string; width: number; height: number } | null;
};

/** The page gutter, lined up with Container (max-w-6xl, px-5 sm:px-8). */
const inset = "max(20px, calc((100% - 1152px) / 2 + 20px))";
const insetSm = "max(32px, calc((100% - 1152px) / 2 + 32px))";

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={flip ? "rotate-180" : undefined}>
      <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const arrowButton =
  "flex size-[44px] items-center justify-center rounded-full border border-[#e7e7e7] bg-white text-black transition-opacity duration-200 hover:bg-[#f5f5f5] disabled:pointer-events-none disabled:opacity-30";

/**
 * Past releases: a row of release cards that scrolls sideways and snaps,
 * bleeding to the window's edges, with arrows that step one card at a time.
 */
export function ReleaseSlider({ title, slides }: { title: string; slides: readonly ReleaseSlide[] }) {
  const list = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = list.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (direction: 1 | -1) => {
    const el = list.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="past-releases" className="mt-[96px] md:mt-[140px]">
      <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-x-6 px-5 sm:px-8">
        <h2 id="past-releases" className="font-serif text-[40px] leading-[1.2] tracking-[-0.03em] text-black md:text-[56px]">
          {title}
        </h2>
        <div className="mb-[0.3em] flex shrink-0 items-center gap-x-[12px]">
          <IntentLink
            href="/release-notes/all"
            className="mr-[8px] text-[15px] text-black/60 underline decoration-black/25 underline-offset-[3px] hover:text-black hover:decoration-current"
          >
            All releases
          </IntentLink>
          <button type="button" aria-label="Newer releases" className={`${arrowButton} hidden sm:flex`} disabled={edges.start} onClick={() => step(-1)}>
            <Arrow flip />
          </button>
          <button type="button" aria-label="Older releases" className={`${arrowButton} hidden sm:flex`} disabled={edges.end} onClick={() => step(1)}>
            <Arrow />
          </button>
        </div>
      </div>
      <ul
        ref={list}
        className="mt-[32px] flex snap-x snap-mandatory gap-x-[16px] overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] md:mt-[48px] md:gap-x-[30px] [&::-webkit-scrollbar]:hidden px-[var(--inset)] scroll-px-[var(--inset)] sm:px-[var(--inset-sm)] sm:scroll-px-[var(--inset-sm)]"
        style={{ "--inset": inset, "--inset-sm": insetSm } as CSSProperties}
      >
        {slides.map((s) => (
          <li key={s.href} className="w-[82vw] shrink-0 snap-start sm:w-[min(520px,70vw)]">
            <IntentLink href={s.href} className="group block transition-opacity duration-200 hover:opacity-80">
              <div className="aspect-[571/387] overflow-hidden rounded-[16px] bg-black/[0.06] md:rounded-[30px]">
                {s.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static files sized at capture; no optimiser needed
                  <img className="size-full object-cover" src={s.cover.src} alt="" width={s.cover.width} height={s.cover.height} loading="lazy" />
                ) : (
                  <div className="flex size-full items-center justify-center bg-hero font-serif text-[64px] tracking-[-0.03em] text-white md:text-[88px]">
                    {s.version}
                  </div>
                )}
              </div>
              <p className="caption mt-[24px] flex items-center gap-x-[10px] !text-[11px] text-black md:mt-[32px] md:!text-[12px]">
                <span>{s.date}</span>
                <span aria-hidden="true" className="size-[3px] rounded-full bg-black" />
                <span>{s.version}</span>
              </p>
              <h3 className="mt-[12px] text-[26px] leading-[1.17] tracking-[-0.03em] text-pretty text-black md:text-[34px]">{s.title}</h3>
            </IntentLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
