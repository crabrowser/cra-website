import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, howToLd, pageMetadata, softwareLd } from "@/lib/seo";
import { AppIcon } from "@/components/site/logo";
import { DownloadButton } from "@/components/site/download-button";
import { download, install, site } from "@/content/site";
import { latest } from "@/content/releases";

export const metadata = pageMetadata({
  title: "Download",
  description: `Download Cra ${site.version} for macOS 14 and later. Signed and notarized by Apple, free and open source.`,
  path: "/download",
});

/**
 * One screen, as on diabrowser.com/download: the icon, a headline and the
 * button, which starts the DMG and opens the install guide at /download/thanks.
 */
export default function DownloadPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <JsonLd
          data={[
            breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Download", path: "/download" }]),
            softwareLd(latest.date),
            howToLd("Install Cra on macOS", "Download, install and open Cra for the first time.", [
              ...install.dmg.steps,
              "Follow the welcome steps to import from your current browser, then press ⌘T and type where you want to go.",
            ]),
          ]}
        />
        <section className="flex min-h-[100svh] flex-col items-center justify-center px-[20px] py-[100px]">
          <AppIcon className="mb-[32px] size-[100px] md:mb-[40px] min-[1000px]:mb-[50px]" />
          <h1 className="mx-auto text-center font-serif text-balance text-[48px] leading-[54px] tracking-[-0.02em] text-black/85 md:text-[72px] md:leading-[84px]">
            {download.titleLineOne}
            <br />
            {download.titleLineTwo}
          </h1>
          <div className="mt-[40px]">
            <DownloadButton
              label={download.cta}
              arrow={false}
              className="h-[56px] w-max max-w-none rounded-[14px] px-[28px] text-[18px] font-medium md:text-[20px]"
            />
          </div>
          <p className="mt-[24px] max-w-[55ch] text-center text-[16px] leading-[20px] text-balance text-black/50 md:mt-[40px]">{download.note}</p>
          <a href={site.dmgIntelUrl} className="mt-[12px] text-[16px] leading-[20px] text-black/50 underline underline-offset-4 hover:text-black/80">
            {download.intel}
          </a>
          <Link href="/iphone" className="mt-[12px] text-[16px] leading-[20px] text-black/50 underline underline-offset-4 hover:text-black/80">
            {download.iphone}
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
