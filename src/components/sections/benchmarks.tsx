import { IntentLink } from "@/components/site/intent-link";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { benchmarksPage } from "@/content/benchmarks";
import { anton, CardGrid, inkLook } from "./benchmark-cards";

/** Every benchmark card in the site's ink-on-paper look; the /benchmarks page and the home section share it. */
export function BenchmarkGrid() {
  return (
    <div className={anton.variable}>
      <CardGrid look={inkLook} />
    </div>
  );
}

/** The home page's benchmarks: the cards on the page's own background, as on /benchmarks, and a way there. */
export function Benchmarks() {
  return (
    <Section id="benchmarks">
      <div className="flex flex-col items-center text-center">
        <p className="caption text-black/50">{benchmarksPage.eyebrow}</p>
        <h2 className="h2-display mt-[16px] max-w-[18ch]">Lighter than the browsers it replaces</h2>
        <p className="p2-body lg:p1-body mt-[20px] max-w-[52ch] text-pretty text-black/60">{benchmarksPage.lede}</p>
      </div>
      <Reveal className="mt-[32px] md:mt-[56px]">
        <BenchmarkGrid />
      </Reveal>
      <div className="mt-[28px] flex justify-center">
        <IntentLink
          href="/benchmarks"
          className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
        >
          The benchmarks page
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
        </IntentLink>
      </div>
    </Section>
  );
}
