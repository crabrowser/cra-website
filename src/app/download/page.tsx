import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { CopyCommand } from "@/components/site/copy-command";
import { breadcrumbLd, howToLd, pageMetadata, softwareLd } from "@/lib/seo";
import { AppIcon } from "@/components/site/logo";
import { Button } from "@/components/ui/button";
import { install, site } from "@/content/site";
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
            ...install.dmg.steps,
            "Follow the welcome steps to import from your current browser, then press ⌘T and type where you want to go.",
          ]),
        ]}
      />
      <div className="flex flex-col gap-[40px]">
        <div className="flex flex-col gap-[24px] rounded-[20px] border border-black/10 bg-white p-[28px]">
          <div className="flex flex-col items-start gap-[20px] sm:flex-row sm:items-center">
            <AppIcon className="size-20 shrink-0 drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)]" />
            <div className="flex flex-1 flex-col gap-[6px]">
              <p className="text-[20px] font-medium">Cra {latest.version} for macOS</p>
              <p className="p2-body text-black/60">Apple silicon · macOS 14 Sonoma or later · about 180 MB unpacked, most of it Chromium</p>
            </div>
          </div>
          <div className="flex flex-col gap-[10px]">
            <p className="text-[16px] font-medium">{install.terminal.title}</p>
            <p className="p2-body text-black/60">{install.terminal.body}</p>
            <CopyCommand command={install.command} event="install_command_copied" />
          </div>
          <div className="flex flex-col items-start gap-[12px] border-t border-black/10 pt-[24px] sm:flex-row sm:items-center sm:justify-between">
            <p className="p2-body text-black/60">Prefer a regular download? It needs one approval in System Settings, explained below.</p>
            <Button render={<a href={site.dmgUrl} data-phantom-event="download_dmg" />} nativeButton={false} className="h-[50px] shrink-0 gap-3 rounded-full bg-black px-6 text-[17px] font-normal text-white hover:bg-[#424242]">
              Download Cra.dmg
              <ArrowDown data-icon="inline-end" className="size-[18px]" />
            </Button>
          </div>
        </div>

        <div className="article">
          <h2 className="!mt-0">{install.dmg.title}</h2>
          <ol>
            {install.dmg.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
            <li>The welcome steps offer to make Cra your default browser and to import your tabs, passwords and extensions from Arc, Dia, Chrome, Safari and others. Then press ⌘T and type where you want to go.</li>
          </ol>

          <h2>Why does macOS ask?</h2>
          <p>
            {install.why} Read the <a href={site.installScriptUrl} target="_blank" rel="noreferrer">install script</a> or{" "}
            <Link href="/build">build Cra from source</Link>.
          </p>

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
