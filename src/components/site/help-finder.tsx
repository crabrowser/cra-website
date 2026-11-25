"use client";

import { useEffect, useId, useState } from "react";
import { Search } from "lucide-react";
import { faq, faqId, guides, helpGroups, plain, stepText } from "@/content/help";
import { HelpIcon } from "@/components/site/help-icons";

/*
 * The top of /help: a box that searches every guide and question, over an index of the
 * guides by band. With JavaScript off the index is plain links to each guide's id, and
 * every guide is on the page below it.
 */

type Hit = { href: string; title: string; icon: string; where: string; snippet: string; score: number };

const guideEntries = guides.map((g) => {
  const steps = g.steps.map((s) => plain(stepText(s)));
  const group = helpGroups.find((x) => x.id === g.group)?.title ?? "";
  return { g, steps, group, hay: [g.title, g.summary, group, ...steps].join(" ").toLowerCase() };
});

const faqEntries = faq.map((f) => ({ f, hay: `${f.q} ${f.a}`.toLowerCase() }));

/** The step that holds the most of the words, or the summary when none does. */
function bestLine(lines: readonly string[], words: readonly string[], fallback: string) {
  let best = fallback;
  let most = 0;
  for (const line of lines) {
    const low = line.toLowerCase();
    const n = words.filter((w) => low.includes(w)).length;
    if (n > most) {
      most = n;
      best = line;
    }
  }
  return best;
}

function search(query: string): Hit[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (hay: string) => words.every((w) => hay.includes(w));
  const titleScore = (title: string) => words.filter((w) => title.toLowerCase().includes(w)).length;
  const hits: Hit[] = [
    ...guideEntries
      .filter((e) => matches(e.hay))
      .map((e) => ({
        href: `#${e.g.slug}`,
        title: e.g.title,
        icon: e.g.icon,
        where: e.group,
        snippet: bestLine(e.steps, words, e.g.summary),
        score: titleScore(e.g.title) * 2 + 1,
      })),
    ...faqEntries
      .filter((e) => matches(e.hay))
      .map((e) => ({ href: `#${faqId(e.f.q)}`, title: e.f.q, icon: "question", where: "Questions", snippet: e.f.a, score: titleScore(e.f.q) * 2 })),
  ];
  return hits.sort((a, b) => b.score - a.score);
}

function Chip({ icon, size = "md" }: { icon: string; size?: "sm" | "md" }) {
  return (
    <span
      className={
        size === "sm"
          ? "flex size-[30px] shrink-0 items-center justify-center rounded-[8px] bg-black/[0.05] text-black/65"
          : "flex size-[36px] shrink-0 items-center justify-center rounded-[10px] bg-black/[0.05] text-black/70"
      }
    >
      <HelpIcon name={icon} className={size === "sm" ? "size-[15px]" : "size-[18px]"} />
    </span>
  );
}

/** Every guide by band, as links: what the page shows before anything is typed. */
function Index() {
  return (
    <nav aria-label="Guides" className="grid gap-[10px] text-left sm:grid-cols-2 md:gap-[14px] lg:grid-cols-4">
      {helpGroups.map((group) => (
        <div key={group.id} className="rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[10px] md:p-[12px]">
          <h2 className="caption px-[8px] pt-[8px] pb-[6px] text-black/45">
            <a href={`#${group.id}`} className="hover:text-black/70">
              {group.title}
            </a>
          </h2>
          <ul>
            {guides
              .filter((g) => g.group === group.id)
              .map((g) => (
                <li key={g.slug}>
                  <a href={`#${g.slug}`} className="flex items-center gap-[12px] rounded-[12px] px-[8px] py-[7px] transition-colors hover:bg-black/[0.04] sm:items-start sm:py-[8px]">
                    <Chip icon={g.icon} size="sm" />
                    <span className="flex min-w-0 flex-col gap-[1px]">
                      <span className="text-[15px] leading-[1.35] font-medium text-pretty text-black/85">{g.title}</span>
                      <span className="hidden text-[13.5px] leading-[1.4] text-pretty text-black/50 sm:block">{g.summary}</span>
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Results({ hits, query }: { hits: Hit[]; query: string }) {
  if (hits.length === 0) {
    return (
      <p className="py-[32px] text-center text-[16px] text-pretty text-black/55">
        Nothing matches “{query.trim()}”. Try fewer words, or see the <a href="#faq" className="underline underline-offset-4">questions</a>.
      </p>
    );
  }
  return (
    <ul className="mx-auto flex w-full max-w-[760px] flex-col rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[8px] text-left md:p-[10px]">
      {hits.map((h) => (
        <li key={h.href}>
          <a href={h.href} className="flex items-start gap-[14px] rounded-[14px] p-[12px] transition-colors hover:bg-black/[0.04]">
            <Chip icon={h.icon} />
            <span className="flex min-w-0 flex-col gap-[3px]">
              <span className="flex flex-wrap items-baseline gap-x-[10px]">
                <span className="text-[16px] leading-[1.35] font-medium text-black/85">{h.title}</span>
                <span className="text-[12.5px] text-black/40">{h.where}</span>
              </span>
              <span className="line-clamp-2 text-[14.5px] leading-[1.5] text-pretty text-black/55">{h.snippet}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HelpFinder() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const q = query.trim();
  const hits = q ? search(q) : [];

  return (
    <div className="flex w-full flex-col gap-[24px]">
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-[12px]">
        <label htmlFor={inputId} className="sr-only">
          Search the guides
        </label>
        <div className="relative w-full">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-[16px] size-[16px] -translate-y-1/2 text-black/40" strokeWidth={2} />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: split view, uBlock…"
            autoComplete="off"
            spellCheck={false}
            className="h-[48px] w-full rounded-full border-[0.5px] border-black/20 bg-white/80 pr-[18px] pl-[42px] text-[16px] text-black/85 shadow-[0_1px_2px_rgb(0_0_0/0.04)] outline-none placeholder:text-black/35 focus-visible:border-black/40 focus-visible:ring-[3px] focus-visible:ring-black/10"
          />
        </div>
        <p aria-live="polite" className="text-[13px] text-black/45">
          {q ? (hits.length === 1 ? "1 match" : `${hits.length} matches`) : `${guides.length} guides and ${faq.length} questions`}
        </p>
      </div>
      {q ? <Results hits={hits} query={query} /> : <Index />}
    </div>
  );
}

/** Opens the question a link or search result points at (/help#faq-…), on load and on every hash change. */
export function HashOpener() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      const details = target?.closest("details");
      if (target && details && !details.open) {
        details.open = true;
        target.scrollIntoView({ block: "start" });
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
