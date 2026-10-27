import Link from "next/link";
import { Section } from "@/components/site/section";
import { SponsorButton } from "@/components/site/sponsor-button";
import { SponsorGoal } from "@/components/site/sponsor-goal";
import { support } from "@/content/site";

/** Serif line on the left, why and how on the right: the black sponsor pill and a text link under it. */
export function Support() {
  return (
    <Section id="support">
      <div className="grid gap-[28px] border-t border-black/10 pt-[40px] md:grid-cols-2 md:gap-[60px] md:pt-[60px]">
        <div className="flex flex-col gap-[16px]">
          <p className="caption text-black/50">{support.eyebrow}</p>
          <h2 className="h2-display text-balance">{support.heading}</h2>
        </div>
        <div className="flex flex-col">
          <div className="p2-body lg:p1-body flex flex-col gap-[1em] text-pretty text-black/60 lg:leading-[30px]">
            {support.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-[28px] flex flex-col items-start gap-[18px] md:mt-[40px]">
            <SponsorGoal className="mb-[6px]" />
            <SponsorButton />
            <Link href={support.linkHref} className="group flex items-center gap-[10px] text-[16px] text-black/60 transition-colors duration-200 hover:text-black">
              {support.linkLabel}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
