import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { InlineCode, StatusPill } from "@/components/site/status-pill";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { checkedOn, glance, sections, securityStatuses } from "@/content/security";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Security",
  description: "How Cra gets Chromium security fixes, what it protects and what it does not do yet: updates, signing, site isolation, the sandbox, downloads, passwords and profiles.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <PageShell eyebrow="Security" title="What protects you, and what doesn’t yet" lede="Privacy is half of it. Here is how Cra keeps up with Chromium’s security fixes, what it does to keep sites apart, and where it still falls short of Chrome.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Security", path: "/security" }])} />
      <div className="article">
        <p className="caption !mt-0 text-black/50">
          Checked on Cra {checkedOn.version} (Chromium {checkedOn.chromium}), {checkedOn.date}
        </p>

        <h2>At a glance</h2>
        <table>
          <tbody>
            {glance.map((row) => (
              <tr key={row.label}>
                <td>
                  <a href={row.href} className="!no-underline text-black/80 hover:text-black">{row.label}</a>
                  <span className="mt-[2px] block text-[13.5px] text-black/50">{row.note}</span>
                </td>
                <td className="w-[1%] whitespace-nowrap text-right">
                  <StatusPill {...securityStatuses[row.status]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-[120px] [&>*+*]:mt-[1em]">
            <h2>{s.title}</h2>
            {s.body.map((p) => (
              <p key={p}>
                <InlineCode text={p} />
              </p>
            ))}
            {s.link ? (
              <p>
                {s.link.href.startsWith("/") ? <Link href={s.link.href}>{s.link.label}</Link> : <a href={s.link.href}>{s.link.label}</a>}
              </p>
            ) : null}
          </section>
        ))}

        <p>
          <a href={site.issuesUrl} target="_blank" rel="noreferrer">Open an issue on GitHub</a>. What works with Cra, from password managers to streaming, is on the <Link href="/compatibility">compatibility page</Link>.
        </p>
      </div>
    </PageShell>
  );
}
