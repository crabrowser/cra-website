import { IntentLink } from "@/components/site/intent-link";
import { Support } from "@/components/sections/support";
import { SponsorWall } from "@/components/site/sponsor-wall";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { site, support } from "@/content/site";

export const metadata = pageMetadata({
  title: "Support Cra",
  description: "Cra is free and open source, with no investors and no ads. What it costs to keep a browser going, and how sponsoring helps.",
  path: "/support",
});

const { page } = support;

export default function SupportPage() {
  const contact = site.contactEmail ? `mailto:${site.contactEmail}` : site.discussionsUrl;
  return (
    <PageShell eyebrow={support.eyebrow} title={page.title} lede={page.lede}>
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Support Cra", path: "/support" }])} />
      {/* The band breaks out of the 760px reading column to the full frame. */}
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <Support moreLink={false} className="!my-0" />
      </div>
      <div className="mt-[96px] empty:hidden">
        <SponsorWall />
      </div>
      {/* More air between sections than the shared article style gives (2em). */}
      <div className="article mt-[96px] [&_h2:not(:first-child)]:!mt-[96px]">
        <h2 className="!mt-0">Where the money goes</h2>
        <table>
          <tbody>
            {page.costs.map((c) => (
              <tr key={c.item}>
                <td className="w-[34%] !text-black/85">{c.item}</td>
                <td>{c.body}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>How to help</h2>
        {page.ways.map((w) => (
          <p key={w.title}>
            <strong className="font-medium text-black/85">{w.title}.</strong> {w.body}
          </p>
        ))}
        <p>
          <a href={site.sponsorUrl} target="_blank" rel="noreferrer">Sponsor on GitHub</a>,{" "}
          <a href={site.issuesUrl} target="_blank" rel="noreferrer">open an issue</a> or{" "}
          <a href={site.githubUrl} target="_blank" rel="noreferrer">star the repository</a>.
        </p>

        <h2>What stays the same</h2>
        <ul>
          {page.promise.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h2>{page.business.title}</h2>
        <p>{page.business.body}</p>
        <p>
          <a href={contact} target={site.contactEmail ? undefined : "_blank"} rel="noreferrer">
            {site.contactEmail ?? "Start a discussion on GitHub"}
          </a>
        </p>

        <hr />
        <p className="text-[15px]">
          Something missing from Cra? The <IntentLink href="/roadmap">roadmap</IntentLink> shows what is coming and what is left out on purpose.
        </p>
      </div>
    </PageShell>
  );
}
