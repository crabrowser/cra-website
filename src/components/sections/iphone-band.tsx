import Image from "next/image";
import { IntentLink } from "@/components/site/intent-link";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { iphone } from "@/content/site";

/** The home page's iPhone band: what the app is, the App Store button, and three of its own screens. */
export function IPhoneBand() {
  return (
    <Section id="iphone">
      <div className="flex flex-col items-center text-center">
        <p className="caption text-black/50">{iphone.home.eyebrow}</p>
        <h2 className="h2-display mt-[16px] max-w-[18ch]">{iphone.home.heading}</h2>
        <p className="p2-body lg:p1-body mt-[20px] max-w-[52ch] text-pretty text-black/60">{iphone.home.lede}</p>
        <div className="mt-[28px] flex flex-col items-center gap-[16px] md:flex-row md:gap-[24px]">
          <a
            href={iphone.appStoreUrl}
            className="inline-flex h-[50px] w-max items-center rounded-full bg-black px-[28px] text-[18px] text-white transition-colors hover:bg-[#424242]"
          >
            {iphone.cta}
          </a>
          <IntentLink
            href="/iphone"
            className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
          >
            {iphone.home.more}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
          </IntentLink>
        </div>
      </div>
      <Reveal className="mt-[40px] flex justify-center gap-[12px] md:mt-[64px] md:gap-[40px]">
        {iphone.shots.map((shot, i) => (
          <div
            key={shot.src}
            className={`w-[30%] max-w-[240px] overflow-hidden rounded-[22px] border-[4px] border-black/85 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.18)] md:rounded-[36px] md:border-[6px] ${i === 1 ? "md:-translate-y-[24px]" : ""}`}
          >
            <Image src={shot.src} alt={shot.alt} width={402} height={874} className="block h-auto w-full rounded-[18px] md:rounded-[30px]" />
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
