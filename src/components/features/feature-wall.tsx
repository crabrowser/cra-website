"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { cn } from "cn";
import { KeyCombo } from "@/components/site/kbd";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FeatureMedia, KeysArt, isSmall } from "@/components/features/feature-media";
import { categories, featuresPage, type CategoryId, type Feature } from "@/content/features";
import { releasePath } from "@/content/releases";

type Filter = CategoryId | "all";

const categoryLabel = Object.fromEntries(categories.map((c) => [c.id, c.label])) as Record<CategoryId, string>;

/** Arc's four-point sparkle, the hidden-gem mark. */
function Gem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className} fill="currentColor">
      <path d="M8 0c.6 4.2 3.8 7.4 8 8-4.2.6-7.4 3.8-8 8-.6-4.2-3.8-7.4-8-8 4.2-.6 7.4-3.8 8-8Z" />
    </svg>
  );
}

/** "Everything" deals the categories out in turn, so every row mixes them. */
function interleave(features: readonly Feature[]) {
  const groups = categories.map((c) => features.filter((f) => f.category === c.id));
  const out: Feature[] = [];
  for (let i = 0; out.length < features.length; i++) for (const g of groups) if (g[i]) out.push(g[i]);
  return out;
}

/** A tile's rough height in a 380px column, enough to balance the columns. */
function estimate(f: Feature) {
  const text = 170 + (f.keys?.length && f.media ? 34 : 0);
  if (!f.media) return text + 214;
  const { width, height, density = 2 } = f.media;
  if (isSmall(f.media)) return text + Math.min(400, (height / density) * Math.min(1, 324 / (width / density))) + 56;
  return text + (380 * height) / width;
}

const columnQueries = ["(min-width: 1024px)", "(min-width: 640px)"] as const;
function subscribe(onChange: () => void) {
  const lists = columnQueries.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}
const columnCount = () => (window.matchMedia(columnQueries[0]).matches ? 3 : window.matchMedia(columnQueries[1]).matches ? 2 : 1);

/** Places each tile in the shortest column, so the wall reads across rows. */
function masonry(features: readonly Feature[], count: number) {
  const cols = Array.from({ length: count }, () => ({ height: 0, items: [] as { feature: Feature; index: number }[] }));
  features.forEach((feature, index) => {
    const col = cols.reduce((a, b) => (b.height < a.height - 40 ? b : a));
    col.items.push({ feature, index });
    col.height += estimate(feature) + 20;
  });
  return cols.map((c) => c.items);
}

/**
 * Category pills and a Hidden gems switch over a masonry wall. Clips wait on
 * their poster and play while the pointer is on the tile (in view, on touch
 * screens). A tile opens the feature in a dialog, which /features#<id> also
 * does, so a single feature can be linked to.
 */
export function FeatureWall({ features }: { features: readonly Feature[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [gems, setGems] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  const shown = useMemo(
    () => {
      const picked = features.filter((f) => (filter === "all" || f.category === filter) && (!gems || f.gem));
      return filter === "all" ? interleave(picked) : picked;
    },
    [features, filter, gems],
  );
  const count = useSyncExternalStore(subscribe, columnCount, () => 3);
  const columns = useMemo(() => masonry(shown, count), [shown, count]);
  const popup = useRef<HTMLDivElement>(null);
  const counts = useMemo(() => {
    const base = gems ? features.filter((f) => f.gem) : features;
    return { all: base.length, ...Object.fromEntries(categories.map((c) => [c.id, base.filter((f) => f.category === c.id).length])) } as Record<Filter, number>;
  }, [features, gems]);

  const open = useCallback((id: string | null) => {
    setOpenId(id);
    const url = id ? `#${id}` : window.location.pathname + window.location.search;
    window.history.replaceState(null, "", url);
  }, []);

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (features.some((f) => f.id === id)) setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [features]);

  // Browse within what the filters show; a feature opened by link may be outside them.
  const list = openId && shown.some((f) => f.id === openId) ? shown : features;
  const at = list.findIndex((f) => f.id === openId);
  const step = (d: number) => at >= 0 && open(list[(at + d + list.length) % list.length].id);

  return (
    <div>
      <div className="sticky top-[78px] z-30 -mx-[16px] px-[16px] py-[12px] md:top-[92px] md:mx-0 md:px-0">
        <div className="shadow-nav mx-auto flex w-full max-w-max items-center gap-[6px] overflow-x-auto rounded-[30px] border border-black/8 bg-white/95 p-[6px] backdrop-blur-xl [scrollbar-width:none]">
          <Pill active={filter === "all"} onClick={() => setFilter("all")} count={counts.all}>
            {featuresPage.allLabel}
          </Pill>
          {categories.map((c) => (
            <Pill key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)} count={counts[c.id]} disabled={!counts[c.id]}>
              {c.label}
            </Pill>
          ))}
          <span aria-hidden className="mx-[4px] h-[22px] w-px shrink-0 bg-black/10" />
          <button
            type="button"
            aria-pressed={gems}
            title={featuresPage.gemsHint}
            onClick={() => setGems((g) => !g)}
            className={cn(
              "flex h-[36px] shrink-0 items-center gap-[6px] rounded-[20px] px-[14px] text-[14px] whitespace-nowrap transition-colors duration-200",
              gems ? "bg-hero text-white" : "text-hero hover:bg-hero-pale",
            )}
          >
            <Gem className="size-[12px]" />
            {featuresPage.gemsLabel}
          </button>
        </div>
      </div>

      <p className="caption mt-[20px] text-center text-black/45" aria-live="polite">
        {shown.length} {shown.length === 1 ? "feature" : "features"}
        {gems ? ` · ${featuresPage.gemsHint.toLowerCase()}` : ""}
      </p>

      <div
        key={`${filter}-${gems}`}
        className="mt-[28px] grid items-start gap-[20px]"
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        {columns.map((col, c) => (
          <div key={c} className="flex flex-col gap-[20px]">
            {col.map(({ feature, index }) => (
              <Tile key={feature.id} feature={feature} index={index} onOpen={() => open(feature.id)} />
            ))}
          </div>
        ))}
      </div>

      <Dialog open={at >= 0} onOpenChange={(o) => !o && open(null)}>
        {at >= 0 ? (
          <DialogContent
            ref={popup}
            initialFocus={popup}
            className="max-w-[1000px] gap-0 rounded-[20px] border-[0.5px] border-black/20 bg-white p-0"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <Detail feature={list[at]} />
            <div className="flex items-center justify-between gap-[12px] border-t-[0.5px] border-black/15 px-[20px] py-[14px] md:px-[32px]">
              <Button variant="ghost" className="h-[36px] rounded-full px-[14px] text-[14px] font-normal" onClick={() => step(-1)}>
                <ArrowLeft data-icon="inline-start" /> {list[(at - 1 + list.length) % list.length].title}
              </Button>
              <span className="caption hidden text-black/35 sm:block">
                {at + 1} / {list.length}
              </span>
              <Button variant="ghost" className="h-[36px] rounded-full px-[14px] text-[14px] font-normal" onClick={() => step(1)}>
                {list[(at + 1) % list.length].title} <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}

function Pill({
  active,
  count,
  children,
  ...props
}: { active: boolean; count: number } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "flex h-[36px] shrink-0 items-center gap-[8px] rounded-[20px] px-[14px] text-[14px] whitespace-nowrap transition-colors duration-200 disabled:opacity-35",
        active ? "bg-black text-white" : "text-black/70 hover:bg-black/5",
      )}
      {...props}
    >
      {children}
      <span className={cn("font-mono text-[11px]", active ? "text-white/55" : "text-black/35")}>{count}</span>
    </button>
  );
}

function Badges({ feature }: { feature: Feature }) {
  return (
    <div className="flex flex-wrap items-center gap-[6px]">
      <span className="h-[26px] rounded-[20px] bg-light-grey px-[10px] text-[11px] leading-[26px] tracking-[0.06em] text-black/55 uppercase">
        {categoryLabel[feature.category]}
      </span>
      {feature.gem ? (
        <span className="flex h-[26px] items-center gap-[5px] rounded-[20px] bg-hero-pale px-[10px] text-[11px] tracking-[0.06em] text-hero uppercase">
          <Gem className="size-[10px]" />
          {featuresPage.gemsLabel}
        </span>
      ) : null}
      {feature.craOnly ? (
        <span className="h-[26px] rounded-[20px] bg-toggle-on px-[10px] text-[11px] leading-[26px] tracking-[0.06em] text-black/65 uppercase">
          Not in Arc
        </span>
      ) : null}
    </div>
  );
}

function Tile({ feature, index, onOpen }: { feature: Feature; index: number; onOpen: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const isVideo = feature.media?.src.endsWith(".mp4") ?? false;
  const [playing, setPlaying] = useState(false);

  // Touch screens have no hover: play while the tile is mostly on screen.
  useEffect(() => {
    const v = video.current;
    if (!v || !window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.6 },
    );
    observer.observe(v);
    return () => observer.disconnect();
  }, []);

  const hover = (on: boolean) => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (on) v.play().catch(() => {});
    else {
      v.pause();
      v.currentTime = 0;
    }
  };

  return (
    <article
      className="group animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500"
      style={{ animationDelay: `${Math.min(index, 12) * 30}ms` }}
      onPointerEnter={(e) => e.pointerType === "mouse" && hover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hover(false)}
    >
      <button
        type="button"
        onClick={onOpen}
        className="block w-full overflow-hidden rounded-[14px] border-[0.5px] border-black/25 bg-white/60 text-left transition-[border-color,box-shadow,transform] duration-300 [transform:translateZ(0)] hover:border-black/40 hover:shadow-asset focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <div className="relative">
          {feature.media ? <FeatureMedia ref={video} media={feature.media} size="tile" poster={feature.tilePoster} onPlayingChange={setPlaying} /> : <KeysArt feature={feature} size="tile" />}
          {isVideo ? (
            <span
              aria-hidden
              className={cn(
                "absolute bottom-[12px] left-[12px] flex size-[30px] items-center justify-center rounded-full bg-white/90 text-black shadow-nav transition-opacity duration-300",
                playing && "opacity-0",
              )}
            >
              <Play className="size-[12px] translate-x-[1px]" fill="currentColor" strokeWidth={0} />
            </span>
          ) : null}
        </div>
        <div className="flex flex-col gap-[12px] p-[20px] lg:p-[24px]">
          <Badges feature={feature} />
          <h3 className="h3-serif text-black/85">{feature.title}</h3>
          <p className="p2-body text-pretty text-black/60">{feature.line}</p>
          {feature.keys?.length && feature.media ? (
            <div className="flex flex-wrap items-center gap-[8px] text-[12px] text-black/35">
              {feature.keys.map((combo, i) => (
                <span key={combo.join("")} className="contents">
                  {i > 0 ? <span>or</span> : null}
                  <KeyCombo keys={combo} className="[&_kbd]:h-6 [&_kbd]:min-w-6 [&_kbd]:text-[11px]" />
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </button>
    </article>
  );
}

function Detail({ feature }: { feature: Feature }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.controls = true;
    else v.play().catch(() => {});
  }, [feature.id]);

  return (
    <div key={feature.id} className="animate-in fade-in duration-300">
      {feature.media ? (
        <FeatureMedia ref={video} media={feature.media} size="large" className="rounded-t-[20px]" />
      ) : (
        <KeysArt feature={feature} size="large" />
      )}
      <div className="grid gap-[20px] px-[20px] pt-[24px] pb-[24px] md:grid-cols-[minmax(0,1fr)_auto] md:gap-[40px] md:px-[32px] md:pt-[28px]">
        <div className="flex flex-col gap-[12px]">
          <Badges feature={feature} />
          <DialogTitle className="font-serif text-[32px] leading-[1.15] font-normal tracking-[-0.02em] text-black/85">{feature.title}</DialogTitle>
          <DialogDescription className="p2-body max-w-[62ch] text-pretty text-black/65 md:text-[17px]">{feature.body}</DialogDescription>
        </div>
        <div className="flex flex-col gap-[14px] md:items-end md:pt-[38px]">
          {feature.keys?.map((combo) => (
            <KeyCombo key={combo.join("")} keys={combo} />
          ))}
          {feature.since ? (
            <IntentLink
              href={releasePath(feature.since)}
              className="text-[14px] whitespace-nowrap text-black/50 underline decoration-black/25 underline-offset-[3px] transition-colors hover:text-black hover:decoration-current"
            >
              Since Cra {feature.since}
            </IntentLink>
          ) : null}
        </div>
      </div>
    </div>
  );
}
