import { getSponsorGoal } from "@/lib/sponsors";
import { support } from "@/content/site";
import { cn } from "cn";

/**
 * Progress toward the GitHub Sponsors goal in the site's own style. Hidden
 * until the goal is far enough along that the bar encourages rather than
 * discourages (`support.goal.minPercent`).
 */
export async function SponsorGoal({ className }: { className?: string }) {
  const goal = await getSponsorGoal();
  if (!goal || goal.percent < support.goal.minPercent) return null;
  const percent = Math.min(goal.percent, 100);
  const target = goal.kind === "amount" ? `$${goal.target.toLocaleString("en-US")} a month` : `${goal.target} monthly sponsors`;
  return (
    <div className={cn("w-full max-w-[443px]", className)}>
      <div className="flex items-baseline justify-between gap-[12px] text-[14px]">
        <span className="text-black/85">{support.goal.label(percent, target)}</span>
        <span className="caption text-black/45">{support.goal.caption}</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={support.goal.caption}
        className="mt-[10px] h-[6px] overflow-hidden rounded-full bg-black/8"
      >
        <div className="h-full rounded-full bg-hero" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
