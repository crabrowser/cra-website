import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/sections/hero";
import { LoveWall } from "@/components/sections/love-wall";
import { Steps } from "@/components/sections/steps";
import { Features } from "@/components/sections/features";
import { IPhoneBand } from "@/components/sections/iphone-band";
import { Privacy } from "@/components/sections/privacy";
import { Benchmarks } from "@/components/sections/benchmarks";
import { Support } from "@/components/sections/support";
import { ClosingCta } from "@/components/sections/closing-cta";
import { DownloadDock } from "@/components/sections/download-dock";
import { JsonLd } from "@/components/site/json-ld";
import { SectionReach } from "@/components/site/section-reach";
import { AbTest } from "@/components/site/ab-test";
import { iosSoftwareLd, organizationLd, pageMetadata, softwareLd, websiteLd } from "@/lib/seo";
import { site } from "@/content/site";
import { latest } from "@/content/releases";

export const metadata = pageMetadata({ title: site.name, description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd(), softwareLd(latest.date), iosSoftwareLd()]} />
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* The dock is sticky within this wrapper, so it stops above the footer. */}
        <div className="relative">
          <Hero />
          <DownloadDock />
          <LoveWall />
          {/* A/B test "short" (lib/ab-tests.ts): the whole page (a), or straight from the love wall to the closing band (b). */}
          <AbTest
            test="short"
            a={
              <>
                <Steps />
                <Features />
                <IPhoneBand />
                <Benchmarks />
                <Privacy />
                <Support />
              </>
            }
          />
          <ClosingCta />
        </div>
      </main>
      <SiteFooter />
      <SectionReach />
    </>
  );
}
