import { cn } from "cn";
import { Badge } from "@/components/ui/badge";

/** A coloured dot and a label, as on the roadmap cards. `dot` is a Tailwind background class. */
export function StatusPill({ label, dot, className }: { label: string; dot: string; className?: string }) {
  return (
    <Badge variant="outline" className={cn("h-[24px] gap-[6px] border-black/10 bg-white px-[10px] text-[12.5px] font-medium text-black/70", className)}>
      <span aria-hidden className={cn("size-[7px] rounded-full", dot)} />
      {label}
    </Badge>
  );
}

/** Renders `backticked` spans of a plain string as code. */
export function InlineCode({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? <code key={i}>{part.slice(1, -1)}</code> : part,
      )}
    </>
  );
}
