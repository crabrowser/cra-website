import { IntentLink } from "@/components/site/intent-link";
import { InlineCode } from "@/components/site/status-pill";
import { DownloadButton } from "@/components/site/download-button";
import type { GuideLink, GuideSection } from "@/content/arc-guides";

function GuideLinks({ links }: { links: readonly GuideLink[] }) {
  return (
    <p className="flex flex-wrap gap-x-[20px] gap-y-[6px]">
      {links.map((l) =>
        l.href.startsWith("/") ? (
          <IntentLink key={l.href} href={l.href}>
            {l.label}
          </IntentLink>
        ) : (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ),
      )}
    </p>
  );
}

/**
 * The body of a reading page made of titled sections, in the site's `article` style. With
 * `numbered`, each title carries its step number, for a how-to.
 */
export function GuideSections({ sections, numbered = false }: { sections: readonly GuideSection[]; numbered?: boolean }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className="scroll-mt-[120px] [&>*+*]:mt-[1em]">
          {numbered ? <p className="caption !mt-[2.5em] text-black/45">Step {i + 1}</p> : null}
          <h2 className={numbered ? "!mt-[0.3em]" : undefined}>{s.title}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p}>
              <InlineCode text={p} />
            </p>
          ))}
          {s.items ? (
            <ul>
              {s.items.map((item) => (
                <li key={item}>
                  <InlineCode text={item} />
                </li>
              ))}
            </ul>
          ) : null}
          {s.after?.map((p) => (
            <p key={p}>
              <InlineCode text={p} />
            </p>
          ))}
          {s.links?.length ? <GuideLinks links={s.links} /> : null}
        </section>
      ))}
    </>
  );
}

/** The closing band of a guide: a serif line, one sentence, the download pill and a next page. */
export function GuideCta({ heading, body, link, place = "arc-guide" }: { heading: string; body: string; link: GuideLink; place?: string }) {
  return (
    <div className="mt-[64px] flex flex-col items-center rounded-[12px] border border-dashed border-black/25 px-[20px] py-[48px] text-center md:py-[56px]">
      <h2 className="h2-display max-w-[20ch]">{heading}</h2>
      <p className="p2-body mt-[14px] max-w-[44ch] text-pretty text-black/60">{body}</p>
      <div className="mt-[28px] flex w-full justify-center">
        <DownloadButton place={place} withNote />
      </div>
      <IntentLink href={link.href} className="group mt-[20px] flex items-center gap-[10px] text-[16px] text-black/60 transition-colors duration-200 hover:text-black">
        {link.label}
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-[6px]">→</span>
      </IntentLink>
    </div>
  );
}
