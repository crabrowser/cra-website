import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { DownloadNotice } from "@/components/site/download-notice";
import { ShareArc } from "@/components/site/share-arc";
import { InstallArt } from "@/components/mockups/install-art";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { pageMetadata } from "@/lib/seo";
import { site, thanks, type RichText } from "@/content/site";
import { cn } from "cn";

export const metadata = pageMetadata({
  title: "Thanks for downloading",
  description: `Installing ${site.name} is as easy as 1-2-3: drag it to Applications, bring your browser over, and press ⌘T.`,
  path: "/download/thanks",
  noIndex: true,
});

/** Grid placement from Dia's guide: 3, 4 and 3 of 12 columns, the middle step widest. */
const columns = [
  "min-[1000px]:col-span-3 min-[1000px]:col-start-2",
  "min-[1000px]:col-span-4 min-[1000px]:col-start-5",
  "min-[1000px]:col-span-3 min-[1000px]:col-start-9",
];

function Rich({ text }: { text: RichText }) {
  return text.map((part, i) => (typeof part === "string" ? part : <span key={i} className="font-medium text-black">{part.strong}</span>));
}

/** The page every download button opens, modelled on diabrowser.com/download/thanks. */
export default function ThanksPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <section className="mx-auto mt-[100px] flex max-w-[1440px] flex-col items-center gap-y-[48px] px-[20px] md:mt-[115px] md:gap-y-[60px]">
          <div className="flex flex-col items-center gap-y-[40px]">
            <DownloadNotice />
            <h1 className="text-center font-serif text-[42px] leading-[46px] tracking-[-0.02em] text-black/85 md:text-[54px] md:leading-[60px]">
              {thanks.titleLineOne}
              <br />
              {thanks.titleLineTwo} <span className="chroma-text inline-flex pr-[2px]">1-2-3</span>
            </h1>
          </div>
          <ol className="grid w-full grid-cols-12 gap-x-[20px] gap-y-[40px] md:gap-y-[60px]">
            {thanks.steps.map((step, i) => (
              <li key={step.art} className={cn("col-span-12 flex flex-col items-center gap-[20px] min-[1000px]:items-stretch", columns[i])}>
                <div className="w-full max-w-[400px] overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#f2f2f0,#ebebe8)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.05)] min-[1000px]:h-[300px] min-[1000px]:max-w-none">
                  <div className={cn("mx-auto h-full", i === 1 ? "max-w-[335px] min-[1000px]:max-w-[360px]" : "")}>
                    <InstallArt art={step.art} />
                  </div>
                </div>
                <p className="w-full max-w-[400px] text-[18px] leading-[27px] tracking-[-0.02em] text-black/60 min-[1000px]:max-w-none">
                  <span className="font-medium text-black">{i + 1}</span> <Rich text={step.body} />
                </p>
              </li>
            ))}
          </ol>
          <ShareArc place="thanks" className="justify-center text-center text-[18px] leading-[27px] tracking-[-0.02em] text-black/60" />
        </section>

        <section className="mx-auto my-[100px] max-w-[840px] px-[20px] md:my-[120px]">
          <h2 className="mb-[40px] text-center font-serif text-[42px] leading-[46px] tracking-[-0.02em] text-black/85 md:mb-[60px] md:text-[54px] md:leading-[60px]">{thanks.faqTitle}</h2>
          <Accordion className="gap-[10px]">
            {thanks.faq.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="border-b border-black/10 not-last:border-b">
                <AccordionTrigger className="min-h-[44px] items-center rounded-none py-[10px] pl-[24px] text-[16px] leading-[24px] font-normal text-black/85 hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                  <span aria-hidden className="absolute top-1/2 left-0 size-[12px] -translate-y-1/2 transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45">
                    <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-black/40" />
                    <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-black/40" />
                  </span>
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-[32px] pl-[24px] text-[16px] leading-[24px] text-black/60">
                  {item.a}
                  {"link" in item ? (
                    <>
                      {" "}
                      <Link href={item.link.href} className="text-black/85 underline-offset-4">
                        {item.link.label}
                      </Link>
                      .
                    </>
                  ) : null}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
