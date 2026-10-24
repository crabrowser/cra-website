import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, howToLd, pageMetadata, softwareLd } from "@/lib/seo";
import { AppIcon } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { latest } from "@/content/releases";

export const metadata = pageMetadata({
  title: "Download",
  description: `Download Cra ${site.version} for macOS 14 and later, or build it from source.`,
  path: "/download",
});

export default function DownloadPage() {
  return (
    <PageShell eyebrow={`Version ${latest.version} · ${latest.title}`} title="Download Cra" lede="Free, open source, for macOS 14 and later on Apple silicon. Early access builds are updated often.">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Download", path: "/download" }]),
          softwareLd(latest.date),
          howToLd("Install Cra on macOS", "Download, install and open Cra for the first time.", [
            "Unzip the download and drag Cra to your Applications folder.",
            "On first launch, right-click Cra, choose Open, then Open again in the dialog.",
            "Press ⌘T and type where you want to go, or import your sidebar from Arc or Dia.",
          ]),
        ]}
      />
      <div className="flex flex-col gap-[40px]">
        <div className="flex flex-col items-start gap-[20px] rounded-[20px] border border-black/10 bg-white p-[28px] sm:flex-row sm:items-center">
          <AppIcon className="size-20 shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]" />
          <div className="flex flex-1 flex-col gap-[6px]">
            <p className="text-[20px] font-medium">Cra {latest.version} for macOS</p>
            <p className="p2-body text-black/60">Apple silicon · macOS 14 Sonoma or later · about 180 MB unpacked, most of it Chromium</p>
          </div>
          <Button render={<a href={site.releasesUrl} target="_blank" rel="noreferrer" />} nativeButton={false} className="h-[50px] gap-3 rounded-full bg-black px-6 text-[17px] font-normal text-white hover:bg-[#424242]">
            Download from GitHub
            <ArrowDown data-icon="inline-end" className="size-[18px]" />
          </Button>
        </div>

        <div className="article">
          <h2>Install</h2>
          <ol>
            <li>Unzip the download and drag <strong>Cra</strong> to your Applications folder.</li>
            <li>Early access builds are ad-hoc signed, not notarized. On first launch, right-click Cra, choose <strong>Open</strong>, then <strong>Open</strong> again in the dialog. macOS remembers the choice.</li>
            <li>Press ⌘T and type where you want to go, or choose <strong>Import from Arc or Dia</strong> in the Cra menu to bring your sidebar over.</li>
          </ol>

          <h2>What you get</h2>
          <ul>
            {latest.highlights.map((h) => (
              <li key={h.title}>
                <strong>{h.title}.</strong> {h.body}
              </li>
            ))}
          </ul>

          <h2>Prefer to build it yourself?</h2>
          <p>
            One script fetches Chromium Embedded Framework, builds the app and assembles the bundle. See{" "}
            <Link href="/build">Build from source</Link>. The full list of changes is in the <Link href="/release-notes">release notes</Link>.
          </p>
        </div>

        <a href={site.githubUrl} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-[16px] text-black/70 hover:text-black">
          Source on GitHub <ArrowUpRight className="size-4" />
        </a>
      </div>
    </PageShell>
  );
}
