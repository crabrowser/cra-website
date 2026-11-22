import Link from "next/link";
import { cn } from "cn";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { getGitHubStats } from "@/lib/project-stats";
import { dayAndMonth, releaseSummary } from "@/lib/github-numbers";
import { releases } from "@/content/releases";
import { site, trust } from "@/content/site";

/**
 * Who makes Cra and how to check it: live GitHub numbers and the release count in one hairline
 * card, then the facts that answer "can I trust a browser from one person?", each with its page.
 * A number GitHub doesn't give is left out rather than shown stale or made up.
 */
export async function Trust({ id = "trust" }: { id?: string }) {
  const gh = await getGitHubStats();
  const shipped = releaseSummary(releases);
  const stats = [
    gh.stars !== null && { value: gh.stars, label: trust.stats.stars },
    gh.contributors !== null && { value: gh.contributors, label: trust.stats.contributors },
    gh.closedIssues !== null && { value: gh.closedIssues, label: trust.stats.closedIssues },
    shipped && { value: shipped.count, label: trust.stats.releases(dayAndMonth(shipped.firstDate)) },
  ].filter((s): s is { value: number; label: string } => Boolean(s));

  return (
    <Section id={id}>
      <div className="flex flex-col items-center text-center">
        <p className="caption text-black/50">{trust.eyebrow}</p>
        <h2 className="h2-display mt-[16px] max-w-[20ch]">{trust.heading}</h2>
        <p className="p2-body lg:p1-body mt-[20px] max-w-[48ch] text-pretty text-black/60">{trust.lede}</p>
      </div>

      <Reveal className="mx-auto mt-[32px] max-w-[960px] md:mt-[64px]">
        {stats.length ? (
          <dl className="grid grid-cols-2 overflow-hidden rounded-[12px] border-[0.5px] border-black/30 bg-white/40 md:flex md:divide-x md:divide-black/10">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={cn(
                  "flex flex-col gap-[8px] px-[20px] py-[20px] md:flex-1 md:px-[28px] md:py-[26px]",
                  // Phones: two columns, a rule right of the first and under the first row.
                  i % 2 === 0 && i < stats.length - 1 && "border-r border-black/10",
                  i < stats.length - (stats.length % 2 === 0 ? 2 : 1) && "border-b border-black/10 md:border-b-0",
                  // An odd count on phones: the last number takes the whole row.
                  stats.length % 2 === 1 && i === stats.length - 1 && "col-span-2",
                )}
              >
                <dt className="order-2 text-[14px] leading-[1.35] text-black/55 md:text-[15px]">{s.label}</dt>
                <dd className="order-1 font-serif text-[40px] leading-none tracking-[-0.02em] text-black/85 tabular-nums md:text-[48px]">
                  {s.value.toLocaleString("en-US")}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <ul className="mt-[14px] grid gap-[14px] md:grid-cols-2">
          {trust.facts.map((f) => (
            <li key={f.title} className="flex flex-col rounded-[12px] border-[0.5px] border-black/20 bg-white/40 px-[20px] py-[20px] md:px-[28px] md:py-[24px]">
              <h3 className="text-[17px] font-medium text-black/85">{f.title}</h3>
              <p className="mt-[6px] flex-1 text-[15px] leading-[1.5] text-pretty text-black/60 md:text-[16px]">{f.body}</p>
              <Link href={f.link.href} className="group mt-[14px] flex w-max items-center gap-[10px] text-[15px] text-black/60 transition-colors duration-200 hover:text-black">
                {f.link.label}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
              </Link>
            </li>
          ))}
          <li className="flex items-center justify-center rounded-[12px] border-[0.5px] border-dashed border-black/25 px-[20px] py-[20px] md:py-[24px]">
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex h-[35px] items-center justify-center gap-[12px] rounded-[20px] bg-light-grey px-[24px] text-[16px] leading-[35px] transition-colors duration-300 hover:bg-[#e4e4e4]"
            >
              {trust.githubLabel}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
            </a>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}
