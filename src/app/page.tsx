import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/sections/hero";
import { ArcParity } from "@/components/sections/arc-parity";
import { ArcChecklist } from "@/components/sections/arc-checklist";
import { ArcSection } from "@/components/sections/arc-section";
import { LoveWall } from "@/components/sections/love-wall";
import { Steps } from "@/components/sections/steps";
import { Features } from "@/components/sections/features";
import { Privacy } from "@/components/sections/privacy";
import { Benchmarks } from "@/components/sections/benchmarks";
import { Support } from "@/components/sections/support";
import { ClosingCta } from "@/components/sections/closing-cta";
import { DownloadDock } from "@/components/sections/download-dock";
import { JsonLd } from "@/components/site/json-ld";
import { organizationLd, pageMetadata, softwareLd, websiteLd } from "@/lib/seo";
import { site } from "@/content/site";
import { latest } from "@/content/releases";

export const metadata = pageMetadata({ title: site.name, description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd(), softwareLd(latest.date)]} />
      <SiteHeader />
      <main id="main" className="flex-1">
        {/* The dock is sticky within this wrapper, so it stops above the footer. */}
        <div className="relative">
          <Hero />
          <DownloadDock />
          {/* An A/B test of the Arc section: see arc-section.tsx. */}
          <ArcSection a={<ArcParity />} b={<ArcChecklist />} />
          <LoveWall />
          <Steps />
          <Features />
          <Benchmarks />
          <Privacy />
          <Support />
          <ClosingCta />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
