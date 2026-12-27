import { IntentLink } from "@/components/site/intent-link";
import { cn } from "cn";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { FeatureArt } from "@/components/mockups/feature-art";
import { features } from "@/content/site";

const spans: Record<4 | 6, string> = {
  4: "md:col-span-4",
  6: "md:col-span-6",
};

/** Rows of hairline-bordered cards, 6/4 then 4/6, each with a tag, a line of copy and a picture fading out at the bottom. */
export function Features() {
  return (
    <Section id="features">
      <h2 className="h2-display mx-auto max-w-[17ch] text-center">{features.heading}</h2>
      <div className="mt-[36px] flex flex-col gap-[12px] md:mt-[80px] md:gap-[20px]">
        {features.rows.map((row, r) => (
          <div key={r} className="grid grid-cols-12 gap-[10px] md:grid-cols-10 md:gap-[20px]">
            {row.map((card, c) => (
              <Reveal key={card.tag} delay={c * 0.08} className={cn("col-span-12 md:min-h-[440px]", spans[card.span])}>
                <article className="flex h-full flex-col overflow-hidden rounded-[12px] border-[0.5px] border-black/30 [transform:translateZ(0)]">
                  <div className="flex shrink-0 flex-col gap-[16px] p-[24px] pb-[28px] md:gap-[10px] md:p-[20px] lg:gap-[20px] lg:p-[30px]">
                    <div className="-ml-1 h-[30px] w-fit rounded-[20px] bg-white px-[12px] text-[12px] leading-[30px] tracking-[0.06em] text-black/55 uppercase">
                      {card.tag}
                    </div>
                    <h3 className="p2-body text-pretty font-light text-black/70 lg:text-[20px] lg:leading-[1.5]">
                      {card.body}
                    </h3>
                  </div>
                  <div className="drop-shadow-art flex min-h-0 flex-1 items-end px-[24px] md:px-[30px] lg:px-[60px]">
                    <div className="mask-fade-bottom w-full overflow-hidden rounded-t-[12px]">
                      <FeatureArt kind={card.art} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-[28px] flex justify-center md:mt-[40px]">
        <IntentLink
          href="/features"
          className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
        >
          {features.wallLink}
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
        </IntentLink>
      </div>
    </Section>
  );
}
