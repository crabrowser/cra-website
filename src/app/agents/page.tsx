import { IntentLink } from "@/components/site/intent-link";
import { cn } from "cn";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Section } from "@/components/site/section";
import { DownloadButton } from "@/components/site/download-button";
import { JsonLd } from "@/components/site/json-ld";
import { Reveal } from "@/components/site/reveal";
import { AgentsArt, TerminalArt } from "@/components/mockups/agents-art";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { agentsClosing, agentsPage, limits, sections } from "@/content/agents";

export const metadata = pageMetadata({
  title: "Agents",
  description:
    "Let Claude Code, Codex, Cursor and the other agents you already run use Cra: your tabs, your spaces and the sites you’re logged into, through a built-in MCP server you turn on.",
  path: "/agents",
});

function Toggle({ label, on }: { label: string; on: boolean }) {
  return (
    <span
      role="img"
      aria-label={`${label}: ${on ? "on" : "off"}`}
      className="flex h-[35px] max-w-full items-center gap-[10px] rounded-[20px] bg-[#EBEBEB]/70 px-[12px] text-[13px] leading-[35px] select-none md:gap-[14px] md:px-[16px] md:text-[16px]"
    >
      <span className={cn("size-[12px] shrink-0 rounded-full", on ? "bg-toggle-on" : "bg-toggle-off")} />
      <span className="truncate">{label}</span>
      <span className="h-[20px] w-[37px] shrink-0 bg-white text-center text-[13px] leading-[20px]">{on ? "On" : "Off"}</span>
    </span>
  );
}

export default function AgentsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Agents", path: "/agents" }])]} />
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] md:pt-[170px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center px-[20px] text-center">
          <p className="caption text-black/50">{agentsPage.eyebrow}</p>
          <h1 className="mt-[16px] font-serif text-[52px] leading-[1] font-normal tracking-[-0.035em] text-balance md:text-[88px]">
            {agentsPage.title}
          </h1>
          <p className="p2-body lg:p1-body mt-[24px] max-w-[54ch] text-pretty text-black/60">{agentsPage.lede}</p>
          <ul className="mt-[28px] flex max-w-[680px] flex-wrap justify-center gap-[6px]" aria-label="Agents Cra adds itself to">
            {agentsPage.agents.map((a) => (
              <li key={a} className="rounded-[20px] border-[0.5px] border-black/20 bg-white/50 px-[12px] py-[5px] text-[13px] text-black/60">
                {a}
              </li>
            ))}
          </ul>
          <div className="mt-[32px] flex w-full flex-col items-center gap-[12px]">
            <DownloadButton place="agents-top" />
            <p className="caption text-[11px] text-black/45">Then {agentsPage.where}</p>
          </div>
        </div>

        <Section className="!mt-[56px] md:!mt-[88px]">
          <Reveal className="mx-auto max-w-[860px]">
            <TerminalArt />
          </Reveal>
        </Section>

        {sections.map((s, i) => (
          <Section key={s.id} id={s.id} className="md:!my-[100px]">
            <div className="grid grid-cols-1 items-center gap-[32px] md:grid-cols-2 md:gap-[64px]">
              <div className={cn("flex flex-col gap-[16px]", i % 2 === 1 && "md:order-2")}>
                <p className="caption text-black/45">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="h2-display text-balance">{s.title}</h2>
                <p className="p2-body lg:p1-body text-pretty text-black/60">{s.body}</p>
                <ul className="mt-[4px] flex flex-col gap-[10px] border-t border-black/10 pt-[18px]">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-[12px] text-[15px] leading-[1.5] text-black/65">
                      <span aria-hidden className="mt-[9px] size-[5px] shrink-0 rounded-full bg-hero" />
                      <span className="text-pretty">{pt}</span>
                    </li>
                  ))}
                </ul>
                {s.code ? (
                  <pre className="mt-[4px] overflow-x-auto rounded-[10px] bg-black/[0.04] px-[14px] py-[12px] font-mono text-[12px] leading-[1.6] whitespace-pre-wrap break-words text-black/70">
                    {s.code}
                  </pre>
                ) : null}
              </div>
              <Reveal className={cn("min-w-0", i % 2 === 1 && "md:order-1")}>
                <AgentsArt kind={s.art} />
              </Reveal>
            </div>
          </Section>
        ))}

        <Section id="limits">
          <div className="relative flex flex-col items-center overflow-x-clip rounded-[12px] border border-dashed border-black/25 px-[16px] py-[48px] md:py-[70px]">
            <h2 className="h2-display text-center">
              {limits.headingTop} <br className="md:hidden" />
              {limits.headingBottom}
            </h2>
            <div className="mt-[28px] flex max-w-full flex-col items-center gap-[10px] md:mt-[36px]">
              {limits.toggles.map((t) => (
                <Toggle key={t.label} {...t} />
              ))}
            </div>
            <div className="p2-body lg:p1-body mx-auto mt-[28px] flex max-w-[50ch] flex-col gap-[1em] text-center text-pretty text-black/60 md:mt-[40px] lg:max-w-[48ch] lg:leading-[30px]">
              {limits.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-[28px] md:mt-[40px]">
              <IntentLink
                href={limits.linkHref}
                target="_blank"
                rel="noreferrer"
                className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
              >
                {limits.linkLabel}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
              </IntentLink>
            </div>
          </div>
        </Section>

        <section className="mx-auto mb-[100px] flex max-w-[760px] flex-col items-center gap-[24px] px-[20px] text-center md:mb-[150px]">
          <h2 className="h2-display text-balance">{agentsClosing.heading}</h2>
          <DownloadButton place="agents-bottom" withNote />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
