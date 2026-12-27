import { IntentLink } from "@/components/site/intent-link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Section } from "@/components/site/section";
import { DownloadButton } from "@/components/site/download-button";
import { JsonLd } from "@/components/site/json-ld";
import { FeatureTour } from "@/components/features/feature-tour";
import { FeatureWall } from "@/components/features/feature-wall";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { featureList, featuresPage, tour } from "@/content/features";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Features",
  description: "Everything Cra can do, from spaces and Peek to Site Search and Little Windows, each shown in a clip of the real app.",
  path: "/features",
});

const tourItems = tour.map((id) => featureList.find((f) => f.id === id)!);
const clips = featureList.filter((f) => f.media?.src.endsWith(".mp4")).length;
const gems = featureList.filter((f) => f.gem).length;

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Features", path: "/features" }])]} />
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] md:pt-[170px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-[20px] text-center">
          <p className="caption text-black/50">{featuresPage.eyebrow}</p>
          <h1 className="mt-[16px] font-serif text-[52px] leading-[1] font-normal tracking-[-0.035em] text-balance md:text-[88px]">
            {featuresPage.title}
          </h1>
          <p className="p2-body lg:p1-body mt-[24px] max-w-[52ch] text-pretty text-black/60">{featuresPage.lede}</p>
          <dl className="mt-[32px] flex divide-x-[0.5px] divide-black/20 rounded-[30px] border-[0.5px] border-black/20 bg-white/50">
            {[
              [featureList.length, "features"],
              [clips, "clips"],
              [gems, "hidden gems"],
            ].map(([n, label]) => (
              <div key={label} className="flex items-baseline gap-[6px] px-[14px] py-[10px] md:gap-[8px] md:px-[24px]">
                <dt className="sr-only">{label}</dt>
                <dd className="font-serif text-[22px] leading-none md:text-[26px]">{n}</dd>
                <span aria-hidden className="caption text-[10px] whitespace-nowrap text-black/45 md:text-[11px]">
                  {label}
                </span>
              </div>
            ))}
          </dl>
        </div>

        <Section className="!mt-[56px] md:!mt-[88px]">
          <h2 className="caption mb-[16px] text-black/50">{featuresPage.tourHeading}</h2>
          <FeatureTour items={tourItems} />
        </Section>

        <Section>
          <h2 className="h2-display mx-auto max-w-[17ch] text-center">{featuresPage.wallHeading}</h2>
          <div className="mt-[24px] md:mt-[40px]">
            <FeatureWall features={featureList} />
          </div>
        </Section>

        <section className="mx-auto mb-[100px] flex max-w-[760px] flex-col items-center gap-[24px] px-[20px] text-center md:mb-[150px]">
          <h2 className="h2-display">All of it, free, on your Mac</h2>
          <DownloadButton place="features" withNote />
          <p className="text-[14px] text-black/50">
            Missing something you used in Arc?{" "}
            <IntentLink href={site.issuesUrl} className="underline decoration-black/25 underline-offset-[3px] hover:decoration-current">
              Ask for it on GitHub
            </IntentLink>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
