import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta, GuideSections } from "@/components/site/guide";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { arcAlternative as page } from "@/content/arc-guides";
import { arc } from "@/content/site";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: "/arc-alternative" });

/** For people searching for what to use after Arc: what carries over, what's different, what's missing. */
export default function ArcAlternativePage() {
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede}>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.eyebrow, path: "/arc-alternative" }]), faqLd(page.faq)]} />
      <div className="article">
        <GuideSections sections={page.sections} />

        <h2>{page.faqTitle}</h2>
        {page.faq.map((f) => (
          <div key={f.q} className="[&>*+*]:mt-[0.4em]">
            <h3 className="!mt-[1.2em] !font-sans !text-[18px] !font-medium !tracking-normal text-black/85">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <p className="!mt-[2em] text-[14px] !text-black/50">{arc.disclaimer}</p>
      </div>
      <GuideCta heading={page.cta.heading} body={page.cta.body} link={page.cta.guideLink} />
    </PageShell>
  );
}
