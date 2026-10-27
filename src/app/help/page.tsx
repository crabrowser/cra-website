import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, faqLd, howToLd, pageMetadata } from "@/lib/seo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq, guides } from "@/content/help";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Help",
  description: "Guides for spaces, tabs, split view, Little Windows, Picture in Picture, extensions, importing and scripting Cra.",
  path: "/help",
});

export default function HelpPage() {
  return (
    <PageShell width="wide" eyebrow="Help" title="How Cra works" lede="Short guides to every part of the app, then the questions people ask most.">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Help", path: "/help" }]),
          faqLd(faq),
          ...guides.map((g) => howToLd(g.title, g.summary, g.steps)),
        ]}
      />
      <nav aria-label="Guides" className="mb-[48px] flex flex-wrap gap-[8px]">
        {guides.map((g) => (
          <a key={g.slug} href={`#${g.slug}`} className="rounded-full border border-black/10 bg-white px-[14px] py-[7px] text-[14px] text-black/70 hover:text-black">
            {g.title}
          </a>
        ))}
        <a href="#faq" className="rounded-full border border-black/10 bg-white px-[14px] py-[7px] text-[14px] text-black/70 hover:text-black">
          Questions
        </a>
      </nav>

      <div className="grid gap-[14px] md:grid-cols-2">
        {guides.map((g) => (
          <section key={g.slug} id={g.slug} className="min-w-0 scroll-mt-[120px] rounded-[20px] border border-black/10 bg-white p-[24px] [overflow-wrap:anywhere] md:p-[28px]">
            <h2 className="font-serif text-[28px] leading-[1.1]">{g.title}</h2>
            <p className="mt-[6px] text-[15px] text-black/55">{g.summary}</p>
            <ol className="mt-[18px] flex list-decimal flex-col gap-[10px] pl-[22px] text-[15.5px] leading-[1.55] text-black/75 marker:text-black/35">
              {g.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <section id="faq" className="mt-[72px] scroll-mt-[120px] grid gap-[32px] lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="h2-display">Questions, answered</h2>
          <p className="p2-body mt-[14px] text-black/60">
            Something missing? Open an issue on <a href={site.issuesUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">GitHub</a>, ask in the <a href={site.discussionsUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">discussions</a>
            {site.contactEmail ? <>, or write to <span className="select-all">{site.contactEmail}</span></> : null}.
          </p>
        </div>
        <Accordion defaultValue={[faq[0].q]}>
          {faq.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-black/10">
              <AccordionTrigger className="py-[18px] text-[19px] font-normal hover:no-underline">{item.q}</AccordionTrigger>
              <AccordionContent className="pb-[20px] text-[16px] leading-relaxed text-black/65">
                {item.a}
                {item.link ? (
                  <>
                    {" "}
                    <Link href={item.link.href} className="underline underline-offset-4">{item.link.label}</Link>
                  </>
                ) : null}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <p className="mt-[48px] text-[15px] text-black/55">
        See also the <Link href="/shortcuts" className="underline underline-offset-4">shortcuts</Link>, the <Link href="/privacy" className="underline underline-offset-4">privacy</Link>, <Link href="/security" className="underline underline-offset-4">security</Link> and <Link href="/compatibility" className="underline underline-offset-4">compatibility</Link> pages, and <Link href="/build" className="underline underline-offset-4">building from source</Link>.
      </p>
    </PageShell>
  );
}
