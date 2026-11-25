import type { ReactNode } from "react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { ArtCard, BandHeading, PillLinks } from "@/components/site/visual-page";
import { GuideCard, GuideRow, Question, TextLink } from "@/components/site/help-kit";
import { HashOpener, HelpFinder } from "@/components/site/help-finder";
import { FeatureArt } from "@/components/mockups/feature-art";
import { StepIllustration } from "@/components/mockups/illustrations";
import { InstallArt } from "@/components/mockups/install-art";
import { DefaultBrowserArt } from "@/components/mockups/guide-art";
import { BlockerArt, DataFolderArt, ProfilesArt } from "@/components/mockups/trust-art";
import { CroppedArt, EnginesArt, FramedArt, IPhoneArt, TerminalArt } from "@/components/mockups/help-art";
import { breadcrumbLd, faqLd, howToLd, pageMetadata } from "@/lib/seo";
import { faq, faqId, guides, helpGroups, plain, stepText, type HelpArt } from "@/content/help";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Help",
  description: "Guides for spaces, tabs, split view, Little Windows, Picture in Picture, extensions, importing and scripting Cra.",
  path: "/help",
});

/** The scripting guide's commands, as its terminal runs them. */
const commands = (guides.find((g) => g.slug === "scripting")?.steps ?? []).flatMap((s) => stepText(s).match(/^`([^`]+)`/)?.[1] ?? []);

const arts: Record<HelpArt, ReactNode> = {
  dmg: (
    <ArtCard>
      <InstallArt art="dmg" />
    </ArtCard>
  ),
  iphone: <IPhoneArt />,
  import: (
    <CroppedArt>
      <FeatureArt kind="import" />
    </CroppedArt>
  ),
  defaultBrowser: (
    <ArtCard>
      <DefaultBrowserArt />
    </ArtCard>
  ),
  spaces: (
    <CroppedArt>
      <FeatureArt kind="spaces" />
    </CroppedArt>
  ),
  pinned: (
    <CroppedArt>
      <FeatureArt kind="folders" />
    </CroppedArt>
  ),
  commandBar: (
    <ArtCard>
      <InstallArt art="commandBar" />
    </ArtCard>
  ),
  archive: (
    <FramedArt>
      <StepIllustration kind="archive" />
    </FramedArt>
  ),
  profiles: (
    <ArtCard>
      <ProfilesArt />
    </ArtCard>
  ),
  split: (
    <CroppedArt>
      <FeatureArt kind="split" />
    </CroppedArt>
  ),
  little: (
    <CroppedArt>
      <FeatureArt kind="little" />
    </CroppedArt>
  ),
  pip: (
    <CroppedArt>
      <FeatureArt kind="pip" />
    </CroppedArt>
  ),
  extensions: (
    <CroppedArt>
      <FeatureArt kind="extensions" />
    </CroppedArt>
  ),
  engines: <EnginesArt />,
  blocker: (
    <ArtCard>
      <BlockerArt />
    </ArtCard>
  ),
  terminal: <TerminalArt commands={commands} />,
  dataFolder: (
    <ArtCard>
      <DataFolderArt />
    </ArtCard>
  ),
};

/**
 * The help centre: a search box over an index of every guide, then the guides in four
 * bands, each beside a picture of the part of Cra it explains, then the questions. Every
 * guide's id (the app links /help/<slug>, redirected to /help#<slug>) is on the page, open.
 */
export default function HelpPage() {
  return (
    <PageShell width="wide" centered eyebrow="Help" title="How Cra works" lede="Short guides to every part of the app, then the questions people ask most.">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Help", path: "/help" }]),
          faqLd(faq),
          ...guides.map((g) => howToLd(g.title, g.summary, g.steps.map((s) => plain(stepText(s))))),
        ]}
      />
      <HashOpener />

      <div className="flex flex-col gap-[88px] md:gap-[140px]">
        <div className="flex flex-col items-center gap-[24px]">
          <HelpFinder />
          <PillLinks
            className="justify-center"
            links={[
              { label: "Questions, answered", href: "#faq" },
              { label: "Keyboard shortcuts", href: "/shortcuts" },
            ]}
          />
        </div>

        {helpGroups.map((group) => {
          const inGroup = guides.filter((g) => g.group === group.id);
          const rows = inGroup.filter((g) => g.art);
          const cards = inGroup.filter((g) => !g.art);
          return (
            <section key={group.id} id={group.id} aria-label={group.title} className="flex scroll-mt-[120px] flex-col gap-[56px] md:gap-[96px]">
              <BandHeading title={group.title} />
              {rows.map((g, i) => (
                <GuideRow key={g.slug} guide={g} art={arts[g.art as HelpArt]} flip={i % 2 === 1} />
              ))}
              {cards.length > 0 ? (
                <div className="grid items-start gap-[10px] md:grid-cols-2 md:gap-[14px]">
                  {cards.map((g, i) => (
                    <GuideCard
                      key={g.slug}
                      guide={g}
                      wide={cards.length % 2 === 1 && i === cards.length - 1}
                      leadIns={g.slug === "troubleshooting"}
                    />
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}

        <section id="faq" className="mx-auto flex w-full max-w-[760px] scroll-mt-[120px] flex-col gap-[28px] md:gap-[40px]">
          <div className="flex flex-col items-center gap-[16px] text-center">
            <BandHeading title="Questions, answered" />
            <p className="p2-body max-w-[52ch] text-pretty text-black/60">
              Something missing? Open an issue on <TextLink href={site.issuesUrl}>GitHub</TextLink>, ask in the{" "}
              <TextLink href={site.discussionsUrl}>discussions</TextLink>
              {site.contactEmail ? (
                <>
                  , or write to <span className="select-all">{site.contactEmail}</span>
                </>
              ) : null}
              .
            </p>
          </div>
          <div className="border-t border-black/10">
            {faq.map((item, i) => (
              <Question key={item.q} id={faqId(item.q)} q={item.q} open={i === 0}>
                <p>
                  {item.a}
                  {item.link ? (
                    <>
                      {" "}
                      <TextLink href={item.link.href}>{item.link.label}</TextLink>
                    </>
                  ) : null}
                </p>
              </Question>
            ))}
          </div>
        </section>

        <div className="flex flex-col items-center gap-[16px]">
          <p className="caption text-black/45">See also</p>
          <PillLinks
            className="justify-center"
            links={[
              { label: "Keyboard shortcuts", href: "/shortcuts" },
              { label: "Privacy", href: "/privacy" },
              { label: "Security", href: "/security" },
              { label: "Building from source", href: "/build" },
            ]}
          />
        </div>
      </div>
    </PageShell>
  );
}
