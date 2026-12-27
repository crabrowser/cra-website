import { IntentLink } from "@/components/site/intent-link";
import type { ReactNode } from "react";
import { cn } from "cn";
import { Kbd } from "@/components/site/kbd";
import { PillLinks } from "@/components/site/visual-page";
import { HelpIcon } from "@/components/site/help-icons";
import type { Guide, HelpStep } from "@/content/help";

/*
 * /help's pieces, on top of visual-page.tsx: a guide with its picture (StepRow's layout,
 * with the steps as a numbered list), a guide without one (a hairline card), the steps'
 * text with keycaps and `code`, and the questions as +/− fold-outs that each have an id.
 * Every guide's steps are always on the page, so /help#<slug> lands on them without
 * JavaScript.
 */

/** ⌘T, ⇧⌘L, ⌃⇧=, ⌘, and ⌫ in running text: modifiers then one key. */
const keyPattern = /([⌘⌥⌃⇧]+(?:[A-Z0-9]|[,=\-←→])|⌫)/g;

const codeClass =
  "[&_code]:rounded-[5px] [&_code]:bg-black/[0.05] [&_code]:px-[5px] [&_code]:py-[1px] [&_code]:font-mono [&_code]:text-[0.86em] [&_code]:text-black/75 [&_code]:[overflow-wrap:anywhere]";

function Keys({ combo }: { combo: string }) {
  return (
    <span className="inline-flex translate-y-[-1px] gap-[2px] align-middle whitespace-nowrap">
      {Array.from(combo).map((k, i) => (
        <Kbd key={`${k}-${i}`} className="h-[22px] min-w-[22px] rounded-[5px] px-[5px] text-[12px] text-black/70">
          {k}
        </Kbd>
      ))}
    </span>
  );
}

/** A step's text: `code` spans in the mono, shortcuts as keycaps. */
export function HelpText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code key={i}>{part.slice(1, -1)}</code>
        ) : (
          part.split(keyPattern).map((bit, j) => (j % 2 ? <Keys key={`${i}-${j}`} combo={bit} /> : bit))
        ),
      )}
    </>
  );
}

/** “Problem: fix.” with the problem in bold, for Troubleshooting. */
function LeadIn({ text }: { text: string }) {
  const at = text.indexOf(": ");
  if (at < 0) return <HelpText text={text} />;
  return (
    <>
      <strong className="font-medium text-black/85">
        <HelpText text={text.slice(0, at + 1)} />
      </strong>{" "}
      <HelpText text={text.slice(at + 2)} />
    </>
  );
}

/** The steps as a numbered list with small grey counters. */
export function GuideSteps({ steps, leadIns, columns }: { steps: readonly HelpStep[]; leadIns?: boolean; columns?: boolean }) {
  return (
    <ol
      role="list"
      className={cn(
        "text-[16px] leading-[1.6] text-pretty text-black/65",
        codeClass,
        columns ? "flex flex-col gap-[14px] md:block md:columns-2 md:gap-x-[48px] md:[&>li]:mb-[14px]" : "flex flex-col gap-[14px]",
      )}
    >
      {steps.map((step, i) => {
        const text = typeof step === "string" ? step : step.text;
        return (
          <li key={text} className="flex break-inside-avoid gap-[12px]">
            <span
              aria-hidden
              className="mt-[1px] flex size-[24px] shrink-0 items-center justify-center rounded-full bg-black/[0.06] text-[12.5px] font-medium text-black/55 tabular-nums"
            >
              {i + 1}
            </span>
            <div className="flex min-w-0 flex-col gap-[8px]">
              <p>{leadIns ? <LeadIn text={text} /> : <HelpText text={text} />}</p>
              {typeof step === "string" ? null : (
                <ul className="flex flex-col gap-[6px]">
                  {step.items.map((item) => (
                    <li
                      key={item}
                      className="relative pl-[18px] before:absolute before:top-[0.7em] before:left-[2px] before:size-[5px] before:rounded-full before:bg-black/25"
                    >
                      <HelpText text={item} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function IconChip({ name }: { name: string }) {
  return (
    <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[10px] bg-black/[0.05] text-black/70">
      <HelpIcon name={name} className="size-[18px]" />
    </span>
  );
}

function GuideHead({ guide, size }: { guide: Guide; size: "row" | "card" }) {
  return (
    <div className="flex flex-col gap-[12px]">
      <IconChip name={guide.icon} />
      <h3
        id={`${guide.slug}-title`}
        className={cn(
          "font-serif tracking-[-0.02em] text-balance text-black/85",
          size === "row" ? "text-[32px] md:text-[38px]" : "text-[28px] md:text-[32px]",
          "leading-[1.05] md:leading-[1.05]",
        )}
      >
        {guide.title}
      </h3>
      <p className="text-[17px] leading-[1.5] text-pretty text-black/50">{guide.summary}</p>
    </div>
  );
}

/** A guide beside its picture, swapping sides row by row; on phones the picture comes first. */
export function GuideRow({ guide, art, flip }: { guide: Guide; art: ReactNode; flip?: boolean }) {
  return (
    <section
      id={guide.slug}
      aria-labelledby={`${guide.slug}-title`}
      className="grid scroll-mt-[120px] items-center gap-[28px] md:grid-cols-2 md:gap-[56px] lg:gap-[80px]"
    >
      <div aria-hidden className={cn("min-w-0", flip && "md:order-2")}>
        {art}
      </div>
      <div className={cn("flex min-w-0 flex-col gap-[24px]", flip && "md:order-1")}>
        <GuideHead guide={guide} size="row" />
        <GuideSteps steps={guide.steps} />
        {guide.links ? <PillLinks links={guide.links} /> : null}
      </div>
    </section>
  );
}

/** A guide with no picture: a hairline card, wide with its steps in two columns when it sits alone. */
export function GuideCard({ guide, wide, leadIns }: { guide: Guide; wide?: boolean; leadIns?: boolean }) {
  return (
    <section
      id={guide.slug}
      aria-labelledby={`${guide.slug}-title`}
      className={cn(
        "flex min-w-0 scroll-mt-[120px] flex-col gap-[24px] rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[22px] md:p-[36px]",
        wide && "md:col-span-2",
      )}
    >
      <GuideHead guide={guide} size="card" />
      <GuideSteps steps={guide.steps} leadIns={leadIns} columns={wide} />
      {guide.links ? <PillLinks links={guide.links} /> : null}
    </section>
  );
}

/** The thanks page's +/− fold-out, with an id so a search result or a link can open it. */
export function Question({ id, q, open, children }: { id: string; q: string; open?: boolean; children: ReactNode }) {
  return (
    <details id={id} open={open} className="group scroll-mt-[120px] border-b border-black/10">
      <summary className="relative flex min-h-[44px] cursor-pointer list-none items-center py-[14px] pl-[28px] text-[18px] leading-[1.4] text-black/80 transition-colors hover:text-black [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="absolute top-1/2 left-0 size-[12px] -translate-y-1/2 transition-transform duration-200 group-open:rotate-45">
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-black/40" />
          <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-black/40" />
        </span>
        {q}
      </summary>
      <div className="pb-[24px] pl-[28px] text-[16px] leading-[1.6] text-pretty text-black/60">{children}</div>
    </details>
  );
}

/** A plain text link in the page's underline style. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = "underline underline-offset-4 hover:text-black";
  return href.startsWith("/") || href.startsWith("#") ? (
    <IntentLink href={href} className={cls}>
      {children}
    </IntentLink>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {children}
    </a>
  );
}
