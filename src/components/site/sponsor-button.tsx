import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site, support } from "@/content/site";
import { cn } from "cn";

/** The download pill's twin: same 50px black pill, pointing at GitHub Sponsors. */
export function SponsorButton({ className }: { className?: string }) {
  return (
    <Button
      render={<a href={site.sponsorUrl} target="_blank" rel="noreferrer" />}
      nativeButton={false}
      className={cn(
        "h-[50px] w-full max-w-[443px] gap-3 rounded-full bg-black px-6 text-[18px] font-normal text-white transition-colors hover:bg-[#424242]",
        className,
      )}
    >
      {support.cta}
      <ArrowUpRight data-icon="inline-end" className="size-[18px]" strokeWidth={2} />
    </Button>
  );
}
