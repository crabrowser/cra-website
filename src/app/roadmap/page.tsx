import { Ban, Bot, Cpu, Download, Link2, Monitor, NotebookPen, Palette, PanelLeft, ShieldCheck, Smartphone, Zap } from "lucide-react";
import { cn } from "cn";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { StatusPill } from "@/components/site/status-pill";
import { BandHeading, FactGrid, MoreDetail, PillLinks, Rich, StatRow, type Icon } from "@/components/site/visual-page";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { roadmap, roadmapAreas, roadmapStatuses, type RoadmapArea, type RoadmapItem, type RoadmapStatus } from "@/content/roadmap";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Roadmap",
  description: "What has shipped in Cra, what is being built now, what comes later, and what is deliberately left out.",
  path: "/roadmap",
});

const dot: Record<RoadmapStatus, string> = {
  shipped: "bg-[#4fbe7e]",
  next: "bg-[#3f6df5]",
  later: "bg-[#f6c34a]",
  "not-planned": "bg-black/25",
};

const areaIcons: Record<RoadmapArea, Icon> = {
  sidebar: PanelLeft,
  links: Link2,
  max: Zap,
  engine: Cpu,
  privacy: ShieldCheck,
  devices: Smartphone,
  install: Download,
  yours: Palette,
};

const notPlannedIcons: Record<string, Icon> = {
  "Windows or Linux": Monitor,
  "Built-in AI assistant": Bot,
  Notes: NotebookPen,
};

/** The caption under each count; a status with nothing in it isn't counted. */
const statLabels: Record<RoadmapStatus, string> = {
  shipped: "Shipped, in the current build",
  next: "Being built next",
  later: "Wanted, not started yet",
  "not-planned": "Asked for, left out on purpose",
};

const byStatus = (status: RoadmapStatus) => roadmap.filter((i) => i.status === status);

/** A hairline card for one part of Cra: its icon, title and count, then each item as a fold-out. */
function AreaCard({ icon: Icon, title, items }: { icon: Icon; title: string; items: readonly RoadmapItem[] }) {
  return (
    <section className="mb-[10px] break-inside-avoid rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[18px] md:mb-[14px] md:p-[24px]">
      <div className="flex items-center gap-[12px] pb-[6px]">
        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[10px] bg-black/[0.05] text-black/70">
          <Icon className="size-[18px]" strokeWidth={1.75} />
        </span>
        <h3 className="min-w-0 text-[18px] leading-[1.3] font-medium text-black/85">{title}</h3>
        <span className="ml-auto text-[13px] text-black/40 tabular-nums">{items.length}</span>
      </div>
      <div>
        {items.map((i) => (
          <MoreDetail key={i.title} summary={i.title} className="last:border-b-0">
            <p>
              <Rich text={i.body} />
            </p>
          </MoreDetail>
        ))}
      </div>
    </section>
  );
}

/** Where Cra is going, as a status board: counts, what's coming, what has shipped by area, and what's left out. */
export default function RoadmapPage() {
  const shipped = byStatus("shipped");
  const coming = [...byStatus("next"), ...byStatus("later")];
  const notPlanned = byStatus("not-planned");

  const areas = roadmapAreas
    .map((a) => ({ ...a, icon: areaIcons[a.id], items: shipped.filter((i) => i.area === a.id) }))
    .filter((a) => a.items.length > 0);
  const ungrouped = shipped.filter((i) => !roadmapAreas.some((a) => a.id === i.area));
  if (ungrouped.length > 0) areas.push({ id: "yours", title: "More", icon: Ban, items: ungrouped });

  const stats = (Object.keys(statLabels) as RoadmapStatus[])
    .map((s) => ({ value: String(byStatus(s).length), label: statLabels[s] }))
    .filter((s) => s.value !== "0");

  return (
    <PageShell
      width="wide"
      centered
      eyebrow="Roadmap"
      title="Where Cra is going"
      lede="Honest statuses, no dates. Vote on what matters to you in the issues."
    >
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Roadmap", path: "/roadmap" }])} />

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <StatRow items={stats} className="mx-auto w-full max-w-[900px]" />

        {coming.length > 0 ? (
          <section id="next" className="scroll-mt-[120px]">
            <BandHeading eyebrow="Coming up" title="Being built next" />
            <ul className={cn("mx-auto mt-[32px] grid gap-[14px] md:mt-[40px]", coming.length > 1 ? "md:grid-cols-2" : "max-w-[760px]")}>
              {coming.map((i) => (
                <li key={i.title} className="flex flex-col gap-[12px] rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[22px] md:p-[32px]">
                  <StatusPill label={roadmapStatuses[i.status].label} dot={dot[i.status]} className="self-start" />
                  <h3 className="font-serif text-[28px] leading-[1.1] tracking-[-0.02em] text-black/85 md:text-[32px]">{i.title}</h3>
                  <p className="text-[17px] leading-[1.55] text-pretty text-black/60">
                    <Rich text={i.body} />
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section id="shipped" className="scroll-mt-[120px]">
          <BandHeading eyebrow="Shipped" title="In Cra today" lede={`${shipped.length} things in the current build, by area. Open one for the detail.`} />
          <div className="mt-[32px] flex justify-center md:mt-[40px]">
            <StatusPill label={roadmapStatuses.shipped.label} dot={dot.shipped} />
          </div>
          <div className="mt-[20px] gap-[14px] md:columns-2">
            {areas.map((a) => (
              <AreaCard key={a.title} icon={a.icon} title={a.title} items={a.items} />
            ))}
          </div>
        </section>

        {notPlanned.length > 0 ? (
          <section id="not-planned" className="scroll-mt-[120px]">
            <BandHeading eyebrow={roadmapStatuses["not-planned"].label} title="Left out on purpose" lede={roadmapStatuses["not-planned"].blurb} />
            <FactGrid
              className="mt-[32px] md:mt-[40px]"
              items={notPlanned.map((i) => ({ icon: notPlannedIcons[i.title] ?? Ban, title: i.title, body: i.body, muted: true }))}
            />
          </section>
        ) : null}

        <section className="flex flex-col items-center gap-[24px]">
          <BandHeading title="Something missing?" lede="Open an issue, or say what you’d like in the discussions." />
          <PillLinks
            className="justify-center"
            links={[
              { label: "Open an issue", href: site.issuesUrl },
              { label: "Join the discussions", href: site.discussionsUrl },
              { label: "Release notes", href: "/release-notes" },
            ]}
          />
        </section>
      </div>
    </PageShell>
  );
}
