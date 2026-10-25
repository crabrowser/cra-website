import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { KeyCombo } from "@/components/site/kbd";
import { shortcutGroups } from "@/content/shortcuts";

export const metadata = pageMetadata({
  title: "Keyboard shortcuts",
  description: "Every default shortcut in Cra, and the words that run each action from the command bar.",
  path: "/shortcuts",
});

export default function ShortcutsPage() {
  return (
    <PageShell
      width="wide"
      eyebrow="Reference"
      title="Keyboard shortcuts"
      lede="Arc's defaults, out of the box. Each action also has words you can type into the command bar. Rebind anything in Settings → Shortcuts."
    >
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Keyboard shortcuts", path: "/shortcuts" }])} />
      <div className="grid gap-[14px] md:grid-cols-2">
        {shortcutGroups.map((group) => (
          <section key={group.title} className="rounded-[20px] border border-black/10 bg-white p-[24px] md:p-[28px]">
            <h2 className="font-serif text-[26px] leading-none">{group.title}</h2>
            <dl className="mt-[14px] flex flex-col divide-y divide-black/8">
              {group.items.map((s) => (
                <div key={s.label} className="flex items-start justify-between gap-4 py-[10px]">
                  <dt className="flex flex-col gap-[2px]">
                    <span className="text-[15px] text-black/80">{s.label}</span>
                    {s.say ? <span className="caption text-[11px] text-black/40 normal-case tracking-normal">say: {s.say.join(", ")}</span> : null}
                  </dt>
                  <dd className="shrink-0">
                    {s.keys.length > 0 ? <KeyCombo keys={s.keys} /> : <span className="text-[12px] text-black/40">command bar</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div className="article mt-[48px] max-w-[760px]">
        <h2 className="!mt-0">Changing shortcuts</h2>
        <p>
          To change a shortcut, open Settings → Shortcuts, click it and press the new keys; conflicts are flagged. Overrides are saved in <code>~/Library/Application Support/Cra/keybindings.json</code> as a map from an action id to its shortcuts. Like Chrome, pages get the first chance at shortcuts that are not reserved, so ⌘F inside Google Docs still finds in the document. The action ids are the same ones the <Link href="/help#scripting">cra:// scheme</Link> accepts.
        </p>
      </div>
    </PageShell>
  );
}
