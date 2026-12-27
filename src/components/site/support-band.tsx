"use client";

import Image from "next/image";
import { IntentLink } from "@/components/site/intent-link";
import { useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { HeroCanvas } from "@/components/sections/hero-canvas";
import { LogoMark } from "@/components/site/logo";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Sponsor } from "@/lib/sponsors";
import { site, support } from "@/content/site";
import { cn } from "cn";

type Frequency = "monthly" | "once";
type Tier = (typeof support.picker)["monthly" | "once"][number];

const { picker } = support;
const checkout = `${site.sponsorUrl}/sponsorships`;
/** The yellow of the logo's fourth ribbon: the one warm thing on the blue, like Ardia's sun. */
const SUN = "#f6c34a";

type SupportBandProps = {
  /** Public sponsors (lib/sponsors), shown on the card beside "you". */
  sponsors: Sponsor[];
  /** The version the next release notes will carry. */
  nextVersion: string;
  /** The goal bar, rendered on the server (SponsorGoal onDark). */
  goal?: ReactNode;
  /** Show "Where the money goes" under the picker (off on /support, which is that page). */
  moreLink?: boolean;
  className?: string;
};

/**
 * The sponsor band: the hero's moving cobalt behind a big serif line, the amount
 * picker, and a release-notes card that shows what the hovered amount gets.
 * Every amount is a plain link into GitHub Sponsors' checkout for its tier and the
 * custom field a GET form to GitHub's own amount form, so only the switch and the
 * card need JavaScript.
 */
export function SupportBand({ sponsors, nextVersion, goal, moreLink = true, className }: SupportBandProps) {
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [hovered, setHovered] = useState<number | "custom" | null>(null);
  const tiers: readonly Tier[] = picker[frequency];
  const suggested = picker.suggested[frequency];
  const per = frequency === "monthly" ? "/mo" : null;
  const shownAmount = hovered ?? suggested;
  const tier = tiers.find((t) => t.amount === shownAmount) ?? null;

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[32px] bg-hero text-white md:rounded-[48px]",
        className,
      )}
    >
      <HeroCanvas base="#2848e0" deep="#0c1a78" light="#6f8dff" className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      {/* Soft top light, so the band reads as lit from above like the hero. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[45%] bg-gradient-to-b from-white/10 to-transparent" />

      <div className="grid gap-[56px] px-[24px] py-[56px] md:px-[56px] md:py-[88px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[40px] lg:px-[80px] lg:py-[104px]">
        <div className="flex min-w-0 flex-col items-start">
          <p className="caption flex items-center gap-[10px] text-white/70">
            <span aria-hidden className="block h-[10px] w-[16px] -rotate-6 rounded-[55%_45%_60%_40%/60%_50%_50%_40%]" style={{ background: SUN }} />
            {picker.kicker}
          </p>
          <h2 className="mt-[18px] max-w-[11ch] font-serif text-[52px] leading-[0.95] tracking-[-0.035em] text-balance md:text-[80px] lg:text-[96px]">
            {picker.heading}
          </h2>
          <p className="mt-[22px] max-w-[44ch] text-[17px] leading-[1.5] text-pretty text-white/75 md:text-[19px]">{picker.body}</p>

          {goal ? <div className="mt-[32px] w-full max-w-[443px]">{goal}</div> : null}

          <ToggleGroup
            value={[frequency]}
            onValueChange={(value) => {
              const next = value[0] as Frequency | undefined;
              if (next) setFrequency(next);
            }}
            aria-label="How often"
            spacing={0}
            className="mt-[32px] rounded-full bg-white/10 p-[4px] ring-1 ring-white/20 ring-inset backdrop-blur-md"
          >
            {(["monthly", "once"] as const).map((f) => (
              <ToggleGroupItem
                key={f}
                value={f}
                className="h-[38px] !rounded-full px-[18px] text-[15px] font-medium text-white/75 hover:bg-transparent hover:text-white focus-visible:ring-white/40 aria-pressed:bg-white aria-pressed:text-[#0c1a78]"
              >
                {picker.frequencies[f]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          <ul
            aria-label={frequency === "monthly" ? "Monthly amounts" : "One-time amounts"}
            className="mt-[16px] flex flex-wrap gap-[10px]"
            onMouseLeave={() => setHovered(null)}
          >
            {tiers.map((t) => {
              const sun = t.amount === suggested;
              return (
                <li key={t.amount}>
                  <a
                    href={`${checkout}?tier_id=${t.tierId}&preview=false`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`$${t.amount}${per ? " a month" : " once"}, ${t.name}`}
                    onMouseEnter={() => setHovered(t.amount)}
                    onFocus={() => setHovered(t.amount)}
                    onBlur={() => setHovered(null)}
                    style={sun ? { background: SUN } : undefined}
                    className={cn(
                      "flex h-[50px] min-w-[72px] items-center justify-center gap-[3px] rounded-full px-[18px] text-[18px] font-medium tabular-nums transition-[background-color,transform,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] outline-none hover:-translate-y-[2px] focus-visible:ring-[3px] focus-visible:ring-white/60",
                      sun
                        ? "text-[#1b1a14] shadow-[0_10px_30px_-10px_rgba(246,195,74,0.8),inset_0_1px_0_rgba(255,255,255,0.5)] hover:shadow-[0_14px_36px_-10px_rgba(246,195,74,0.95),inset_0_1px_0_rgba(255,255,255,0.5)]"
                        : "bg-white/10 text-white ring-1 ring-white/25 ring-inset backdrop-blur-md hover:bg-white/20",
                    )}
                  >
                    ${t.amount.toLocaleString("en-US")}
                    {per && <span className={cn("text-[12px] font-normal", sun ? "text-black/55" : "text-white/55")}>{per}</span>}
                  </a>
                </li>
              );
            })}
            <li>
              <form
                action={checkout}
                method="get"
                target="_blank"
                onMouseEnter={() => setHovered("custom")}
                onFocus={() => setHovered("custom")}
                onBlur={() => setHovered(null)}
                className="flex h-[50px] items-center rounded-full bg-white/10 pr-[6px] pl-[18px] ring-1 ring-white/25 ring-inset backdrop-blur-md transition-colors duration-300 focus-within:bg-white/20 focus-within:ring-white/60 hover:bg-white/20"
              >
                <input type="hidden" name="frequency" value={frequency === "monthly" ? "recurring" : "one-time"} />
                <input type="hidden" name="preview" value="false" />
                <span aria-hidden className="text-[18px] text-white/60">$</span>
                <input
                  name="amount"
                  type="text"
                  inputMode="numeric"
                  pattern="[1-9][0-9]{0,4}"
                  maxLength={5}
                  required
                  autoComplete="off"
                  placeholder={picker.custom}
                  title="Whole dollars"
                  aria-label={frequency === "monthly" ? "Monthly amount in dollars" : "One-time amount in dollars"}
                  className="w-[76px] bg-transparent pl-[4px] text-[18px] font-medium tabular-nums text-white outline-none placeholder:text-[16px] placeholder:font-normal placeholder:text-white/50"
                />
                {per && <span className="mr-[8px] text-[12px] text-white/55">{per}</span>}
                <button
                  type="submit"
                  aria-label={frequency === "monthly" ? "Sponsor this amount monthly" : "Sponsor this amount once"}
                  className="flex size-[38px] items-center justify-center rounded-full bg-white text-[#0c1a78] transition-transform duration-300 hover:scale-105"
                >
                  <ArrowRight className="size-[17px]" strokeWidth={2.25} />
                </button>
              </form>
            </li>
          </ul>

          <p aria-live="polite" className="mt-[18px] min-h-[48px] max-w-[46ch] text-[16px] leading-[24px] text-pretty text-white/70">
            {tier ? (
              <>
                <span className="font-medium text-white">{tier.name}.</span> {tier.perk}
              </>
            ) : (
              picker.customPerk
            )}
          </p>
          <p className="mt-[4px] text-[13px] leading-[19px] text-white/50">{picker.fine[frequency]}</p>
          {moreLink ? (
            <IntentLink
              href={support.linkHref}
              className="group mt-[24px] flex items-center gap-[10px] text-[16px] text-white/75 transition-colors duration-200 hover:text-white"
            >
              {support.linkLabel}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
            </IntentLink>
          ) : null}
        </div>

        <ThanksCard tier={tier} sponsors={sponsors} nextVersion={nextVersion} />
      </div>
    </div>
  );
}

/**
 * What the sponsor gets, drawn like the page it lands on: the release notes'
 * opening thank-you with the current sponsors and "you", or for the Company tier
 * the logo row on /support. Text that isn't the point is grey bars, as in the
 * site's other mockups. The stamp names the tier and how often.
 */
function ThanksCard({ tier, sponsors, nextVersion }: { tier: Tier | null; sponsors: Sponsor[]; nextVersion: string }) {
  const wall = tier?.place === "wall";
  // Names read better than logins: sponsors with a name first, first names only, three named beside "you".
  const people = sponsors
    .filter((s) => !s.company)
    .sort((a, b) => Number(b.name !== b.login) - Number(a.name !== a.login))
    .slice(0, 4);
  const companies = sponsors.filter((s) => s.company).slice(0, 2);
  const names = people.slice(0, 3).map((s) => (s.name !== s.login ? s.name.split(" ")[0] : s.login));

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[500px] self-center pt-[28px] lg:mr-0">
      {/* The logo as a sticker, slapped on the card's corner like Ardia's sun over its hills. */}
      <div className="absolute -top-[18px] -left-[22px] z-20 motion-safe:animate-float md:-left-[44px]" style={{ ["--float-rotate" as string]: "-14deg" }}>
        <LogoMark className="size-[92px] drop-shadow-[0_14px_22px_rgba(6,14,70,0.45)] md:size-[124px]" />
      </div>

      <div className="relative rotate-[2.5deg] rounded-[28px] bg-[#fbfaf7] p-[28px] text-black shadow-[0_2px_4px_rgba(6,14,70,0.12),0_30px_60px_-20px_rgba(6,14,70,0.55),0_60px_100px_-40px_rgba(6,14,70,0.5)] md:p-[36px]">
        <div className="flex items-center justify-between pl-[56px] md:pl-[64px]">
          <span className="caption text-black/45">{wall ? "crabrowser.app/support" : picker.card.notes}</span>
          {!wall && <span className="font-mono text-[12px] text-black/40">Cra {nextVersion}</span>}
        </div>

        <div className="mt-[22px] flex flex-col gap-[10px]">
          <span className="h-[18px] w-[78%] rounded-full bg-black/[0.08]" />
          <span className="h-[18px] w-[52%] rounded-full bg-black/[0.08]" />
        </div>

        {wall ? (
          <div className="mt-[30px] text-center">
            <p className="font-serif text-[30px] leading-none tracking-[-0.02em]">{picker.card.wall}</p>
            <div className="mt-[22px] flex items-center justify-center gap-[12px]">
              {companies.map((c) => (
                <Image key={c.login} src={c.avatar} alt="" width={72} height={72} className="size-[72px] rounded-[28%] bg-black/5 ring-1 ring-black/8" />
              ))}
              <span
                className="flex size-[72px] items-center justify-center rounded-[28%] text-center text-[12px] leading-[14px] font-medium text-[#1b1a14] ring-2 ring-[#1b1a14]/20 ring-offset-2 ring-offset-[#fbfaf7]"
                style={{ background: SUN }}
              >
                {picker.card.logo}
              </span>
              <span className="size-[72px] rounded-[28%] bg-black/[0.06]" />
            </div>
          </div>
        ) : (
          <div className="mt-[30px] text-center">
            <p className="mx-auto max-w-[30ch] text-[17px] leading-[1.45] text-pretty text-black/75 md:text-[18px]">
              Thank you,{" "}
              {/* "A, B and you", without the serial comma, like sponsorThanks in the real notes. */}
              {names.map((n, i) => (
                <span key={n} className="whitespace-nowrap">
                  {n}
                  {i < names.length - 1 ? "," : ""}{" "}
                </span>
              ))}
              {names.length ? "and " : ""}
              <mark className="rounded-[6px] px-[5px] text-[#1b1a14]" style={{ background: SUN }}>
                {picker.card.you}
              </mark>
              , for sponsoring Cra.
            </p>
            <div className="mt-[20px] flex items-center justify-center">
              {people.map((p) => (
                <Image
                  key={p.login}
                  src={p.avatar}
                  alt=""
                  width={48}
                  height={48}
                  className="-mx-[5px] size-[48px] rounded-full bg-black/5 ring-[3px] ring-[#fbfaf7]"
                />
              ))}
              <span
                className="-mx-[5px] flex size-[48px] items-center justify-center rounded-full text-[13px] font-semibold text-[#1b1a14] ring-[3px] ring-[#fbfaf7]"
                style={{ background: SUN }}
              >
                You
              </span>
            </div>
          </div>
        )}

        <div className="mt-[30px] flex flex-col gap-[9px]">
          <span className="h-[10px] w-full rounded-full bg-black/[0.06]" />
          <span className="h-[10px] w-[92%] rounded-full bg-black/[0.06]" />
          <span className="h-[10px] w-[64%] rounded-full bg-black/[0.06]" />
        </div>

        {/* The stamp: re-keyed so it lands again on every change. */}
        {tier ? (
          <div
            key={`${tier.name}-${tier.amount}`}
            className="absolute -right-[8px] -bottom-[26px] flex size-[116px] flex-col items-center justify-center rounded-full border-[3px] border-dashed border-white/50 bg-[#0c1a78] text-center text-white shadow-[0_14px_30px_-10px_rgba(6,14,70,0.6)] motion-safe:animate-stamp md:-right-[30px] md:size-[132px]"
            style={{ ["--stamp-rotate" as string]: "-10deg", transform: "rotate(-10deg)" }}
          >
            <span className="font-serif text-[24px] leading-none tracking-[-0.02em] md:text-[27px]">{tier.name}</span>
            <span className="mt-[6px] max-w-[78%] font-mono text-[10px] leading-[13px] tracking-[0.06em] text-balance text-white/70 uppercase">{tier.pace}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
