import { cn } from "cn";
import { Section } from "@/components/site/section";
import { Marquee } from "@/components/site/marquee";
import { IntentLink } from "@/components/site/intent-link";
import { privacy } from "@/content/site";

function TogglePill({ label, on }: { label: string; on: boolean }) {
  return (
    <span
      role="img"
      aria-label={`${label}: ${on ? "on" : "off"}`}
      className="flex h-[35px] items-center gap-[14px] rounded-[20px] bg-[#EBEBEB]/70 px-[16px] text-[16px] leading-[35px] whitespace-nowrap select-none"
    >
      <span className={cn("size-[12px] rounded-full", on ? "bg-toggle-on" : "bg-toggle-off")} />
      {label}
      <span className="h-[20px] w-[37px] bg-white text-center text-[13px] leading-[20px]">{on ? "On" : "Off"}</span>
    </span>
  );
}

/** Dashed-border block: serif line, marquee of toggles, serif line, copy, link pill. */
export function Privacy() {
  return (
    <Section id="privacy">
      <div className="relative border border-dashed border-black/25 flex flex-col items-center overflow-x-clip rounded-[12px] py-[48px] md:py-[70px]">
        <h2 className="sr-only">
          {privacy.headingTop} {privacy.headingBottom}
        </h2>
        <p className="h2-display text-center">{privacy.headingTop}</p>
        <div className="my-[20px] w-full">
          <Marquee>
            {privacy.toggles.map((t) => (
              <TogglePill key={t.label} {...t} />
            ))}
          </Marquee>
        </div>
        <p className="h2-display text-center">{privacy.headingBottom}</p>
        <div className="p2-body lg:p1-body mx-auto mt-[28px] flex max-w-[50ch] md:mt-[40px] flex-col gap-[1em] px-[20px] text-center text-pretty text-black/60 md:px-0 lg:max-w-[48ch] lg:leading-[30px]">
          {privacy.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-[28px] md:mt-[40px]">
          <IntentLink
            href={privacy.linkHref}
            className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
          >
            {privacy.linkLabel}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
          </IntentLink>
        </div>
      </div>
    </Section>
  );
}
