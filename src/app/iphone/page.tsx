import Image from "next/image";
import QRCode from "qrcode";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, iosSoftwareLd, pageMetadata } from "@/lib/seo";
import { AppIcon } from "@/components/site/logo";
import { iphone, site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Cra for iPhone",
  description: "Cra for iPhone on the App Store: the free, open-source take on Arc Search.",
  path: "/iphone",
});

/**
 * The iPhone app, laid out like /download: the icon, a headline, the App Store button and,
 * for someone reading on a computer, a QR code of the same link; then the app's own screens.
 */
export default async function IPhonePage() {
  const qr = await QRCode.toString(iphone.appStoreUrl, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: "#000000d9", light: "#00000000" },
  });

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <JsonLd data={[iosSoftwareLd(), breadcrumbLd([{ name: "Cra", path: "/" }, { name: "iPhone", path: "/iphone" }])]} />
        <section className="flex flex-col items-center px-[20px] pt-[140px] pb-[60px] md:pt-[160px]">
          <AppIcon className="mb-[32px] size-[100px] md:mb-[40px]" />
          <h1 className="mx-auto text-center font-serif text-balance text-[48px] leading-[54px] tracking-[-0.02em] text-black/85 md:text-[72px] md:leading-[84px]">
            {iphone.titleLineOne}
            <br />
            {iphone.titleLineTwo}
          </h1>
          <p className="mt-[24px] max-w-[52ch] text-center text-[18px] leading-[26px] text-balance text-black/60">{iphone.intro}</p>
          <div className="mt-[40px] flex flex-col items-center gap-[32px] md:flex-row md:gap-[48px]">
            <a
              href={iphone.appStoreUrl}
              className="inline-flex h-[56px] w-max items-center rounded-[14px] bg-black px-[28px] text-[18px] font-medium text-white transition-colors hover:bg-black/80 md:text-[20px]"
            >
              {iphone.cta}
            </a>
            <figure className="hidden flex-col items-center gap-[12px] md:flex">
              <div
                className="size-[132px] rounded-[16px] border border-black/10 bg-white p-[12px]"
                role="img"
                aria-label={`QR code for ${iphone.appStoreUrl}`}
                dangerouslySetInnerHTML={{ __html: qr }}
              />
              <figcaption className="max-w-[20ch] text-center text-[14px] leading-[18px] text-black/50">{iphone.qrCaption}</figcaption>
            </figure>
          </div>
          <p className="mt-[32px] max-w-[55ch] text-center text-[16px] leading-[20px] text-balance text-black/50">{iphone.requirements}</p>
          <p className="mt-[12px] max-w-[55ch] text-center text-[16px] leading-[20px] text-balance text-black/50">
            {iphone.betaLead}{" "}
            <a href={iphone.testflightUrl} className="underline underline-offset-4 hover:text-black/80">
              {iphone.betaLink}
            </a>
            . {iphone.feedbackLead}{" "}
            <a href={site.issuesUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-black/80">
              {iphone.feedbackLink}
            </a>
            .
          </p>
        </section>
        <section className="flex flex-wrap justify-center gap-[24px] px-[20px] pb-[120px] md:gap-[40px]">
          {iphone.shots.map((shot) => (
            <div key={shot.src} className="w-[240px] overflow-hidden rounded-[36px] border-[6px] border-black/85 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
              <Image src={shot.src} alt={shot.alt} width={402} height={874} className="block h-auto w-full rounded-[30px]" />
            </div>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
