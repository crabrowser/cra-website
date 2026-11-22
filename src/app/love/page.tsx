import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { LoveGrid } from "@/components/sections/love-wall";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { love, lovePage as page } from "@/content/love";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: page.path });

/** Every public word of praise we found, each card linking to where it was said. */
export default function LovePage() {
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide">
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.title, path: page.path }])]} />
      <LoveGrid items={love} />
      <p className="mt-[24px] text-center text-[14px] text-black/50">{page.note}</p>
    </PageShell>
  );
}
