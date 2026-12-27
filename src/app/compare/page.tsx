import { IntentLink } from "@/components/site/intent-link";
import { cn } from "cn";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { GuideCta } from "@/components/site/guide";
import { BandHeading } from "@/components/site/visual-page";
import { Mark } from "@/components/site/compare-table";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { comparePage as page, rivals, rows, type Rival, type RowKey } from "@/content/compare";

export const metadata = pageMetadata({ title: page.metaTitle, description: page.description, path: "/compare" });

/** The rows the overview shows for every browser at once; each page has the rest. */
const overview: RowKey[] = ["spaces", "arcImport", "openSource", "mv2", "adBlocker", "price"];
const label = (k: RowKey) => rows.find((r) => r.key === k)!.label;
const craValue = (k: RowKey) => rows.find((r) => r.key === k)!.cra;

function Card({ r }: { r: Rival }) {
  return (
    <IntentLink
      href={`/compare/${r.slug}`}
      className="group flex items-start gap-[16px] rounded-[12px] border-[0.5px] border-black/20 bg-white/60 p-[20px] transition-colors duration-300 hover:border-black/40 hover:bg-white md:p-[24px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/mockups/browsers/${r.icon}.png`} alt="" width={48} height={48} className="size-[48px] shrink-0" />
      <span className="flex min-w-0 flex-col gap-[6px]">
        <span className="text-[18px] leading-[1.3] font-medium text-black/85">
          Cra vs {r.name}
          <span className="ml-[8px] inline-block text-black/40 transition-transform duration-300 group-hover:translate-x-[4px]">→</span>
        </span>
        <span className="text-[15px] leading-[1.45] text-pretty text-black/55">{r.summary}</span>
      </span>
    </IntentLink>
  );
}

const cols = "grid grid-cols-[150px_repeat(6,minmax(84px,1fr))] items-center gap-x-[8px] md:grid-cols-[200px_repeat(6,minmax(0,1fr))]";

/** Every browser in a row, the overview's columns across. Scrolls sideways on a phone. */
function Overview() {
  const line = (name: string, icon: string, href: string | null, value: (k: RowKey) => Rival["values"][RowKey], cra = false) => (
    <li key={name} className={cn(cols, "px-[16px] py-[14px] md:px-[24px]", cra && "bg-black/[0.03]")}>
      <span className="flex items-center gap-[10px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt="" width={24} height={24} className="size-[24px] shrink-0" />
        {href ? (
          <IntentLink href={href} className="text-[15px] font-medium text-black/80 underline decoration-black/15 underline-offset-[3px] hover:decoration-black/50">
            {name}
          </IntentLink>
        ) : (
          <span className="text-[15px] font-medium text-black/85">{name}</span>
        )}
      </span>
      {overview.map((k) => (
        <span key={k} className="flex justify-center text-center">
          <Mark value={value(k).value} cra={cra} />
        </span>
      ))}
    </li>
  );
  return (
    <div className="overflow-x-auto rounded-[14px] border-[0.5px] border-black/20 bg-white/70">
      <div className="min-w-[680px]">
        <div className={cn(cols, "caption border-b-[0.5px] border-black/15 px-[16px] py-[14px] text-black/45 md:px-[24px]")}>
          <span />
          {overview.map((k) => (
            <span key={k} className="text-center text-balance">
              {label(k)}
            </span>
          ))}
        </div>
        <ul className="divide-y-[0.5px] divide-black/10">
          {line("Cra", "/mockups/app-icons/segments.png", null, craValue, true)}
          {rivals.map((r) => line(r.name, `/mockups/browsers/${r.icon}.png`, `/compare/${r.slug}`, (k) => r.values[k]))}
        </ul>
      </div>
    </div>
  );
}

export default function CompareIndexPage() {
  const groups = [
    { title: "Arc, and the browsers like it", items: rivals.filter((r) => r.kind === "arc-style") },
    { title: "Everyday browsers", items: rivals.filter((r) => r.kind === "everyday") },
  ];
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide" centered>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: page.eyebrow, path: "/compare" }])]} />
      <div className="flex flex-col gap-[88px] md:gap-[120px]">
        {groups.map((g) => (
          <section key={g.title} className="mx-auto flex w-full max-w-[960px] flex-col gap-[28px] md:gap-[40px]">
            <BandHeading title={g.title} />
            <div className="grid gap-[10px] md:grid-cols-2 md:gap-[16px]">
              {g.items.map((r) => (
                <Card key={r.slug} r={r} />
              ))}
            </div>
          </section>
        ))}
        <section id="at-a-glance" className="mx-auto flex w-full max-w-[960px] scroll-mt-[120px] flex-col gap-[28px] md:gap-[40px]">
          <BandHeading title="At a glance" lede="A few of the rows, for every browser at once. Each comparison has the rest." />
          <Overview />
        </section>
      </div>
      <div className="mx-auto max-w-[760px]">
        <GuideCta
          heading="Try Cra beside the one you use"
          body="Import on first launch and keep your current browser while you decide."
          link={{ label: "Everything Cra can do", href: "/features" }}
          place="compare"
        />
      </div>
    </PageShell>
  );
}
