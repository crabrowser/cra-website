import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta, GuideSections } from "@/components/site/guide";
import { breadcrumbLd, howToLd, pageMetadata } from "@/lib/seo";
import { moveFromArc as page } from "@/content/arc-guides";
import { arc } from "@/content/site";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: "/move-from-arc" });

/** The switch from Arc, step by step: download, import, default browser, update channel, help. */
export default function MoveFromArcPage() {
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede}>
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.eyebrow, path: "/move-from-arc" }]),
          howToLd(
            page.metaTitle,
            page.description,
            page.steps.map((s) => `${s.title}. ${s.paragraphs[0].replaceAll("`", "")}`),
          ),
        ]}
      />
      <div className="article">
        <GuideSections sections={page.steps} numbered />
        <p className="!mt-[2em] text-[14px] !text-black/50">{arc.disclaimer}</p>
      </div>
      <GuideCta heading={page.cta.heading} body={page.cta.body} link={page.cta.otherLink} />
    </PageShell>
  );
}
