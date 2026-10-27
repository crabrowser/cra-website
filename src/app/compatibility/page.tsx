import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { StatusPill } from "@/components/site/status-pill";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { compatibility, compatStatuses, testedOn } from "@/content/compatibility";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Compatibility",
  description: "What works in Cra: 1Password, KeePassXC and Bitwarden, Google sign-in, passkeys, uBlock Origin and other extensions, YouTube and streaming services.",
  path: "/compatibility",
});

export default function CompatibilityPage() {
  return (
    <PageShell width="wide" eyebrow="Compatibility" title="What works in Cra" lede="Password managers, sign-ins, extensions and streaming, tried in Cra itself. “Not tested yet” means nobody has tried it, not that it fails.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Compatibility", path: "/compatibility" }])} />
      <p className="caption mb-[24px] text-black/50">
        Tested on Cra {testedOn.version} (Chromium {testedOn.chromium}), {testedOn.date}
      </p>
      <div className="grid gap-[14px] md:grid-cols-2">
        {compatibility.map((group) => (
          <section key={group.title} className="rounded-[20px] border border-black/10 bg-white p-[24px] md:p-[28px]">
            <h2 className="font-serif text-[26px] leading-none">{group.title}</h2>
            <ul className="mt-[18px] flex flex-col divide-y divide-black/8">
              {group.items.map((item) => (
                <li key={item.name} className="py-[14px]">
                  <div className="flex flex-wrap items-center justify-between gap-x-[12px] gap-y-[6px]">
                    <p className="text-[16px] font-medium text-black/85">{item.name}</p>
                    <StatusPill {...compatStatuses[item.status]} />
                  </div>
                  <p className="mt-[6px] text-[14.5px] leading-[1.5] text-black/60">{item.body}</p>
                  {item.link ? (
                    <p className="mt-[6px] text-[14.5px]">
                      {item.link.href.startsWith("/") ? (
                        <Link href={item.link.href} className="text-black/70 underline underline-offset-4 hover:text-black">{item.link.label}</Link>
                      ) : (
                        <a href={item.link.href} target="_blank" rel="noreferrer" className="text-black/70 underline underline-offset-4 hover:text-black">{item.link.label}</a>
                      )}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-[40px] text-[15px] text-black/55">
        Something not listed, or not working? <a href={site.issuesUrl} target="_blank" rel="noreferrer" className="underline underline-offset-4">Open an issue</a>. How Cra handles security updates, sandboxing and downloads is on the <Link href="/security" className="underline underline-offset-4">security page</Link>.
      </p>
    </PageShell>
  );
}
