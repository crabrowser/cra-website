import {
  AppWindow,
  BadgeCheck,
  Box,
  Clock,
  Cpu,
  Download,
  Globe,
  HelpCircle,
  History,
  Info,
  KeyRound,
  MemoryStick,
  Power,
  RefreshCw,
  Search,
  Settings2,
  SplitSquareHorizontal,
  SquareTerminal,
  TriangleAlert,
  Users,
} from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { StatusPill } from "@/components/site/status-pill";
import { KeyCombo } from "@/components/site/kbd";
import { ArtCard, BandHeading, MoreDetail, PillLinks, StepRow, type Icon } from "@/components/site/visual-page";
import { CardGrid, DashedBox, GridCaption, InfoTable, Text } from "@/components/site/trust-kit";
import {
  EngineUpdateArt,
  IsolationArt,
  KeychainItemArt,
  ProfilesArt,
  SafeBrowsingArt,
  SandboxArt,
  SigningArt,
} from "@/components/mockups/trust-art";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { checkedOn, glance, securityPage as page, sections, securityStatuses } from "@/content/security";

export const metadata = pageMetadata({ title: "Security", description: page.description, path: "/security" });

const icons: Record<string, Icon> = {
  engine: Cpu,
  refresh: RefreshCw,
  badge: BadgeCheck,
  split: SplitSquareHorizontal,
  box: Box,
  download: Download,
  warning: TriangleAlert,
  key: KeyRound,
  users: Users,
  clock: Clock,
  power: Power,
  settings: Settings2,
  help: HelpCircle,
  info: Info,
  terminal: SquareTerminal,
  globe: Globe,
  app: AppWindow,
  memory: MemoryStick,
  history: History,
  search: Search,
};

const withIcons = <T extends { icon: string }>(items: readonly T[]) => items.map((i) => ({ ...i, icon: icons[i.icon] ?? Info }));

function Paragraphs({ items }: { items: readonly string[] }) {
  return items.map((p) => (
    <p key={p}>
      <Text text={p} />
    </p>
  ));
}

/** How Cra keeps up with Chromium and what keeps sites apart, with a status for each protection. */
export default function SecurityPage() {
  const { updates, version, updatePrivacy, signing, isolation, sandbox, downloads, passwords, links, profiles, report } = sections;
  return (
    <PageShell eyebrow={page.eyebrow} title={page.title} lede={page.lede} width="wide" centered>
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Security", path: "/security" }])} />
      <p className="caption -mt-[24px] mb-[48px] text-center text-black/45 md:-mt-[32px] md:mb-[64px]">
        Checked on Cra {checkedOn.version} (Chromium {checkedOn.chromium}), {checkedOn.date}
      </p>

      <div className="flex flex-col gap-[72px] md:gap-[120px]">
        <section id="glance" className="flex scroll-mt-[120px] flex-col gap-[16px]">
          <GridCaption>At a glance</GridCaption>
          <CardGrid
            columns={3}
            items={glance.map((g) => ({
              icon: icons[g.icon] ?? Info,
              title: g.label,
              body: g.note,
              href: g.href,
              badge: <StatusPill {...securityStatuses[g.status]} />,
            }))}
          />
        </section>

        <section id={updates.id} className="flex scroll-mt-[120px] flex-col gap-[40px] md:gap-[56px]">
          <StepRow eyebrow={updates.eyebrow} title={updates.title} art={<ArtCard><EngineUpdateArt /></ArtCard>}>
            <Paragraphs items={updates.body} />
          </StepRow>
          <div className="flex flex-col gap-[16px]">
            <GridCaption>{updates.install.title}</GridCaption>
            <CardGrid columns={3} items={withIcons(updates.install.items)} />
          </div>
        </section>

        <section id={version.id} className="flex scroll-mt-[120px] flex-col items-center gap-[28px] md:gap-[36px]">
          <BandHeading title={version.title} lede={version.lede} />
          <CardGrid columns={3} items={withIcons(version.items)} className="w-full" />
          <PillLinks links={[version.link]} />
        </section>

        <section id={updatePrivacy.id} className="grid scroll-mt-[120px] items-center gap-[28px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-[56px] lg:gap-[80px]">
          <div className="flex min-w-0 flex-col gap-[16px]">
            <p className="caption text-black/45">{updatePrivacy.eyebrow}</p>
            <h2 className="font-serif text-[34px] leading-[1.05] tracking-[-0.02em] text-black/85 md:text-[40px]">{updatePrivacy.title}</h2>
            <p className="text-[17px] leading-[1.55] text-pretty text-black/60">{updatePrivacy.lede}</p>
            <PillLinks links={[updatePrivacy.link]} className="mt-[6px]" />
          </div>
          <InfoTable rows={updatePrivacy.rows} className="min-w-0" />
        </section>

        <StepRow id={signing.id} eyebrow={signing.eyebrow} title={signing.title} art={<ArtCard><SigningArt /></ArtCard>} flip>
          <Paragraphs items={signing.body} />
          <PillLinks links={[signing.link]} className="mt-[6px]" />
        </StepRow>

        <StepRow id={isolation.id} eyebrow={isolation.eyebrow} title={isolation.title} art={<ArtCard><IsolationArt /></ArtCard>}>
          <Paragraphs items={isolation.body} />
        </StepRow>

        <StepRow id={sandbox.id} eyebrow={sandbox.eyebrow} title={sandbox.title} art={<ArtCard><SandboxArt /></ArtCard>} flip>
          <Paragraphs items={sandbox.body} />
        </StepRow>

        <StepRow id={downloads.id} eyebrow={downloads.eyebrow} title={downloads.title} art={<ArtCard><SafeBrowsingArt /></ArtCard>}>
          <Paragraphs items={downloads.body} />
          <MoreDetail summary={downloads.more.summary}>
            <Paragraphs items={downloads.more.body} />
          </MoreDetail>
        </StepRow>

        <StepRow id={passwords.id} eyebrow={passwords.eyebrow} title={passwords.title} art={<ArtCard><KeychainItemArt /></ArtCard>} flip>
          <Paragraphs items={passwords.body} />
        </StepRow>

        <section id={links.id} className="flex scroll-mt-[120px] flex-col items-center gap-[28px] md:gap-[36px]">
          <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
            <h2 className="h2-display max-w-[22ch] text-balance">{links.title}</h2>
            <p className="p2-body mt-[16px] max-w-[52ch] text-pretty text-black/60">
              <Text text={links.lede} />
            </p>
          </div>
          <CardGrid columns={3} items={withIcons(links.items)} className="w-full" />
          <pre className="max-w-full overflow-x-auto rounded-[12px] bg-[#0b0c10] px-[20px] py-[14px] font-mono text-[13.5px] leading-[1.6] text-[#f6f7fb]">
            <code>{links.command}</code>
          </pre>
          <PillLinks links={[links.link]} />
        </section>

        <section id={profiles.id} className="flex scroll-mt-[120px] flex-col gap-[40px] md:gap-[56px]">
          <StepRow eyebrow={profiles.eyebrow} title={profiles.title} art={<ArtCard><ProfilesArt /></ArtCard>}>
            <Paragraphs items={profiles.body} />
          </StepRow>
          <div className="flex flex-col gap-[16px]">
            <GridCaption className="flex items-center gap-[10px]">
              {profiles.incognito.title}
              <KeyCombo keys={profiles.incognito.keys} />
            </GridCaption>
            <CardGrid columns={4} items={withIcons(profiles.incognito.items)} />
          </div>
        </section>
      </div>

      <DashedBox id={report.id} title={report.title} className="mx-auto mt-[72px] max-w-[880px] md:mt-[120px]">
        <Paragraphs items={report.body} />
        <PillLinks links={[report.link]} className="mt-[12px] justify-center" />
      </DashedBox>
    </PageShell>
  );
}
