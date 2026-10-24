import { cn } from "cn";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { roadmap, roadmapStatuses, type RoadmapStatus } from "@/content/roadmap";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Roadmap",
  description: "What has shipped in Cra, what is being built now, what comes later, and what is deliberately left out.",
  path: "/roadmap",
});

const order: RoadmapStatus[] = ["next", "later", "shipped", "not-planned"];
const dot: Record<RoadmapStatus, string> = {
  shipped: "bg-[#4fbe7e]",
  next: "bg-[#3f6df5]",
  later: "bg-[#f6c34a]",
  "not-planned": "bg-black/25",
};

export default function RoadmapPage() {
  return (
    <PageShell width="wide" eyebrow="Roadmap" title="Where Cra is going" lede="Honest statuses, no dates. Vote on what matters to you in the issues.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Roadmap", path: "/roadmap" }])} />
      <div className="grid gap-[14px] md:grid-cols-2">
        {order.map((status) => {
          const items = roadmap.filter((i) => i.status === status);
          const meta = roadmapStatuses[status];
          return (
            <section key={status} className="rounded-[20px] border border-black/10 bg-white p-[24px] md:p-[28px]">
              <div className="flex items-center gap-[10px]">
                <span className={cn("size-[10px] rounded-full", dot[status])} />
                <h2 className="font-serif text-[26px] leading-none">{meta.label}</h2>
                <span className="ml-auto text-[13px] text-black/45">{items.length}</span>
              </div>
              <p className="mt-[6px] text-[14px] text-black/50">{meta.blurb}</p>
              <ul className="mt-[18px] flex flex-col divide-y divide-black/8">
                {items.map((i) => (
                  <li key={i.title} className="py-[12px]">
                    <p className="text-[16px] font-medium text-black/85">{i.title}</p>
                    <p className="mt-[2px] text-[14.5px] leading-[1.5] text-black/60">{i.body}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="mt-[40px] text-[15px] text-black/55">
        Something missing? <a href={site.issuesUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open an issue</a> or join the <a href={site.discussionsUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">discussions</a>.
      </p>
    </PageShell>
  );
}
