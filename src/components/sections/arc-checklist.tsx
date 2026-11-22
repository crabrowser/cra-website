import Link from "next/link";
import { Check } from "lucide-react";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { arcChecklist } from "@/content/arc-checklist";
import { arc } from "@/content/site";

/**
 * Variant B of the home page's Arc section (see arc-section.tsx): "Everything Arc does", a grid
 * of Arc's features with a check each, then what Cra leaves out, unchecked, and the disclaimer.
 * The wrapper carries id="arc".
 */
export function ArcChecklist() {
  return (
    <Section>
      <div className="flex flex-col items-center text-center">
        <p className="caption text-black/50">{arcChecklist.eyebrow}</p>
        <h2 className="h2-display mt-[16px] max-w-[18ch]">{arcChecklist.heading}</h2>
        <p className="p2-body lg:p1-body mt-[20px] max-w-[46ch] text-pretty text-black/60">{arcChecklist.lede}</p>
        <Link
          href={arcChecklist.importLink.href}
          className="group mt-[24px] flex min-h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] py-[4px] text-[16px] leading-[1.35] transition-colors duration-300 hover:bg-[#e4e4e4]"
        >
          {arcChecklist.importLink.label}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
        </Link>
      </div>

      <Reveal className="mx-auto mt-[32px] max-w-[1100px] md:mt-[64px]">
        <ul className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 sm:gap-[14px] lg:grid-cols-4">
          {arcChecklist.items.map((item) => (
            <li
              key={item.title}
              className="flex gap-[14px] rounded-[14px] border-[0.5px] border-black/20 bg-white/60 px-[18px] py-[16px] sm:flex-col sm:gap-[14px] sm:px-[20px] sm:py-[20px]"
            >
              <span aria-hidden className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-hero-pale text-hero">
                <Check className="size-[14px]" strokeWidth={2.5} />
              </span>
              <span className="flex min-w-0 flex-col gap-[4px]">
                <span className="text-[16px] leading-[22px] font-medium text-black/85 md:text-[17px]">
                  <span className="sr-only">In Cra: </span>
                  {item.title}
                </span>
                <span className="text-[14px] leading-[1.45] text-pretty text-black/55 md:text-[15px]">{item.line}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-[14px] rounded-[14px] border border-dashed border-black/25 px-[18px] py-[16px] sm:px-[24px] sm:py-[20px]">
          <p className="caption text-black/45">{arcChecklist.missingLabel}</p>
          <ul className="mt-[12px] grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-[24px]">
            {arcChecklist.missing.map((item) => (
              <li key={item.title} className="flex gap-[14px]">
                <span aria-hidden className="size-[24px] shrink-0 rounded-full border border-dashed border-black/30" />
                <span className="flex min-w-0 flex-col gap-[4px]">
                  <span className="text-[16px] leading-[22px] text-black/70 md:text-[17px]">
                    <span className="sr-only">Not in Cra: </span>
                    {item.title}
                  </span>
                  <span className="text-[14px] leading-[1.45] text-pretty text-black/50 md:text-[15px]">{item.line}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <p className="mx-auto mt-[28px] max-w-[960px] text-center text-[14px] leading-[1.5] text-pretty text-black/50">{arc.disclaimer}</p>
    </Section>
  );
}
