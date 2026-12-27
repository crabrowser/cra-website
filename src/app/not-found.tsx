import type { Metadata } from "next";
import { IntentLink } from "@/components/site/intent-link";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageShell eyebrow="404" title="That tab was archived" lede="The page you asked for is not here. Nothing is lost, though: everything on the site is one click away.">
      <div className="flex flex-wrap gap-[10px]">
        <Button render={<IntentLink href="/" />} nativeButton={false} className="h-[44px] rounded-full bg-black px-5 text-[16px] font-normal text-white hover:bg-[#424242]">
          Back to the start
        </Button>
        <Button render={<IntentLink href="/help" />} nativeButton={false} variant="outline" className="h-[44px] rounded-full px-5 text-[16px] font-normal">
          Help
        </Button>
        <Button render={<IntentLink href="/download" />} nativeButton={false} variant="outline" className="h-[44px] rounded-full px-5 text-[16px] font-normal">
          Download
        </Button>
      </div>
    </PageShell>
  );
}
