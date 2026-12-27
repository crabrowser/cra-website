"use client";

import { useEffect } from "react";
import { IntentLink } from "@/components/site/intent-link";
import { PageShell } from "@/components/site/page-shell";
import { Button } from "@/components/ui/button";

/** Route error boundary. Shown in place of the page when rendering throws. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <PageShell eyebrow="Something went wrong" title="This page hit a snag" lede="The rest of the site is fine. Try again, or head back to the start.">
      <div className="flex flex-wrap gap-[10px]">
        <Button onClick={reset} className="h-[44px] rounded-full bg-black px-5 text-[16px] font-normal text-white hover:bg-[#424242]">
          Try again
        </Button>
        <Button render={<IntentLink href="/" />} nativeButton={false} variant="outline" className="h-[44px] rounded-full px-5 text-[16px] font-normal">
          Back to the start
        </Button>
      </div>
      {error.digest ? <p className="caption mt-[24px] text-black/40">Reference {error.digest}</p> : null}
    </PageShell>
  );
}
