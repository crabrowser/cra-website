"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "cn";
import { KeyCombo } from "@/components/site/kbd";
import type { Feature } from "@/content/features";

/**
 * Five headline features on the cobalt panel. Each clip plays once and hands
 * over to the next; the bar under the active item fills as it plays. Off
 * screen it pauses, and with reduced motion it waits with controls instead.
 */
export function FeatureTour({ items }: { items: readonly Feature[] }) {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const reduce = useRef(false);
  const current = items[index];

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = panel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        const v = video.current;
        if (!v || reduce.current) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // A new clip: start it if the panel is on screen.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.load();
    if (bar.current) bar.current.style.transform = "scaleX(0)";
    if (reduce.current) {
      v.controls = true;
      return;
    }
    if (visible.current) v.play().catch(() => {});
  }, [index]);

  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div ref={panel} className="bg-grain overflow-hidden rounded-[24px] bg-hero text-white">
      <div className="relative z-[2] grid gap-[24px] p-[16px] md:p-[28px] lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-[40px] lg:p-[40px]">
        <ol className="order-2 flex flex-col gap-[4px] lg:order-1">
          {items.map((item, i) => {
            const active = i === index;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={active}
                  className={cn(
                    "w-full rounded-[14px] px-[16px] py-[14px] text-left transition-colors duration-300",
                    active ? "bg-white/12" : "hover:bg-white/6",
                  )}
                >
                  <span className="flex items-baseline gap-[14px]">
                    <span className="font-mono text-[12px] tracking-[0.1em] text-white/50">{String(i + 1).padStart(2, "0")}</span>
                    <span className={cn("h3-serif transition-colors", active ? "text-white" : "text-white/65")}>{item.title}</span>
                  </span>
                  <span
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                      active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-[8px] pl-[34px] text-[15px] leading-[1.5] text-white/75">{item.line}</span>
                      {item.keys?.length ? (
                        <span className="flex flex-wrap gap-[10px] pt-[12px] pl-[34px]">
                          {item.keys.map((combo) => (
                            <KeyCombo
                              key={combo.join("")}
                              keys={combo}
                              className="[&_kbd]:h-6 [&_kbd]:min-w-6 [&_kbd]:border-white/20 [&_kbd]:bg-white/10 [&_kbd]:text-[11px] [&_kbd]:text-white [&_kbd]:shadow-none"
                            />
                          ))}
                        </span>
                      ) : null}
                      <span className="mt-[14px] ml-[34px] block h-[2px] overflow-hidden rounded-full bg-white/20">
                        {active ? <span ref={bar} className="block h-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-linear" /> : null}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="order-1 self-center lg:order-2">
          {current.media ? (
            <video
              key={current.id}
              ref={video}
              className="block h-auto w-full rounded-[12px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ring-1 ring-white/15 animate-in fade-in duration-500"
              width={current.media.width}
              height={current.media.height}
              poster={current.media.poster}
              aria-label={current.media.alt}
              muted
              playsInline
              preload="auto"
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
              }}
              onEnded={next}
            >
              <source src={current.media.src} type="video/mp4" />
            </video>
          ) : null}
        </div>
      </div>
    </div>
  );
}
