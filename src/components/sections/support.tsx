import { SponsorGoal } from "@/components/site/sponsor-goal";
import { SupportBand } from "@/components/site/support-band";
import { getSponsors } from "@/lib/sponsors";
import { releases } from "@/content/releases";
import { cn } from "cn";

/** The version after the newest release, for the release-notes card: 0.1.56 → 0.1.57. */
function nextVersion() {
  const parts = releases[0].version.split(".").map(Number);
  parts[parts.length - 1] += 1;
  return parts.join(".");
}

/**
 * The sponsor band, full width in the 1440px frame with the 10px gutters: on the
 * landing page as its own section, on /support under the title.
 */
export async function Support({ moreLink = true, className }: { moreLink?: boolean; className?: string }) {
  const sponsors = await getSponsors();
  return (
    <section id="support" className={cn("mx-auto my-[56px] w-full max-w-[1440px] px-[10px] md:my-[120px]", className)}>
      <SupportBand sponsors={sponsors} nextVersion={nextVersion()} goal={<SponsorGoal onDark />} moreLink={moreLink} />
    </section>
  );
}
