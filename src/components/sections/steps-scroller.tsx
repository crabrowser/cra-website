"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "cn";

export type StepItem = {
  number: string;
  title: string;
  body: string;
  picture: ReactNode;
};

/**
 * Two-column scroll story: the text list sticks on the left while the
 * pictures scroll past on the right. Whichever picture is nearest the middle
 * of the viewport lights up its text. Stacks to a simple list on phones.
 */
export function StepsScroller({ items }: { items: StepItem[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const update = () => {
      const nodes = refs.current.filter((n): n is HTMLDivElement => n !== null);
      if (nodes.length === 0) return;
      const middle = window.innerHeight / 2;
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      nodes.forEach((node, i) => {
        const rect = node.getBoundingClientRect();
        // Distance from the viewport middle to the picture's top third,
        // so a picture lights up as it arrives rather than once it has passed.
        const anchor = rect.top + rect.height * 0.3;
        const distance = Math.abs(anchor - middle);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="grid grid-cols-12 gap-x-[20px]">
      {/* Sticky text column (desktop) */}
      <ol className="sticky top-[25vh] hidden self-start md:col-span-4 md:flex md:flex-col md:gap-[40px]">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li
              key={item.number}
              className={cn(
                "border-l-2 pl-[24px] transition-colors duration-300",
                isActive ? "border-black" : "border-transparent",
              )}
            >
              <span className={cn("font-mono block text-[11px] tracking-[0.1em]", isActive ? "text-black/50" : "text-black/25")}>
                {item.number}
              </span>
              <h3 className={cn("h3-serif mt-[6px] transition-colors duration-300", isActive ? "text-black/85" : "text-black/30")}>
                {item.title}
              </h3>
              <div
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                  isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <p className="p2-body overflow-hidden pt-[10px] text-black/70">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Pictures (desktop) */}
      <div className="col-span-12 hidden md:col-span-8 md:block">
        {items.map((item, i) => (
          <div
            key={item.number}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="flex min-h-[60vh] items-start pb-[40px]"
          >
            <div className="mx-auto w-full max-w-[760px]">{item.picture}</div>
          </div>
        ))}
      </div>

      {/* Stacked (phones) */}
      <ol className="col-span-12 flex flex-col gap-[60px] md:hidden">
        {items.map((item) => (
          <li key={item.number} className="flex flex-col gap-[20px]">
            <div className="border-l-2 border-black pl-[20px]">
              <span className="font-mono block text-[11px] tracking-[0.1em] text-black/50">{item.number}</span>
              <h3 className="h3-serif mt-[6px]">{item.title}</h3>
              <p className="p2-body mt-[10px] text-black/70">{item.body}</p>
            </div>
            {item.picture}
          </li>
        ))}
      </ol>
    </div>
  );
}
