import Link from "next/link";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { Kbd } from "@/components/site/kbd";
import { arc } from "@/content/site";

/**
 * Arc's feature names beside Cra's, in one hairline card, with the honest small print under it. On the home
 * page it sits in ArcSection's A/B test (shown or left out; arc-section.tsx), whose wrapper carries id="arc".
 */
export function ArcParity() {
  return (
    <Section>
      <div className="flex flex-col items-center text-center">
        <p className="caption text-black/50">{arc.eyebrow}</p>
        <h2 className="h2-display mt-[16px] max-w-[18ch]">{arc.heading}</h2>
        <p className="p2-body lg:p1-body mt-[20px] max-w-[46ch] text-pretty text-black/60">{arc.lede}</p>
      </div>

      <Reveal className="mx-auto mt-[32px] max-w-[960px] md:mt-[64px]">
        <div className="overflow-hidden rounded-[12px] border-[0.5px] border-black/30 bg-white/40">
          <div className="caption hidden grid-cols-[minmax(0,1fr)_28px_minmax(0,1.5fr)_120px] items-center gap-x-[16px] border-b-[0.5px] border-black/20 px-[28px] py-[14px] text-black/45 md:grid">
            <span>In Arc</span>
            <span />
            <span>In Cra</span>
            <span />
          </div>
          <ul className="divide-y-[0.5px] divide-black/15">
            {arc.rows.map((row) => (
              <li
                key={row.arc}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[16px] gap-y-[4px] px-[20px] py-[16px] md:grid-cols-[minmax(0,1fr)_28px_minmax(0,1.5fr)_120px] md:px-[28px] md:py-[18px]"
              >
                <span className="col-span-2 text-[14px] text-black/45 md:col-span-1 md:text-[17px] md:text-black/55">{row.arc}</span>
                <span aria-hidden className="hidden text-black/30 md:block">→</span>
                <span className="text-[16px] text-black/85 md:text-[17px]">{row.cra}</span>
                <span className="flex justify-end gap-[4px]">
                  {row.keys.map((k) => (
                    <Kbd key={k} className="h-6 min-w-6 text-[11px]">
                      {k}
                    </Kbd>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="mx-auto mt-[28px] flex max-w-[960px] flex-col items-center gap-[24px] text-center">
        <div className="flex flex-col gap-[6px] text-[14px] leading-[1.5] text-pretty text-black/50">
          <p>{arc.notYet}</p>
          <p>{arc.disclaimer}</p>
        </div>
        <Link
          href={arc.linkHref}
          className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
        >
          {arc.linkLabel}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
        </Link>
      </div>
    </Section>
  );
}
