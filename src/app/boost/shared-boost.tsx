"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { OpenInCra } from "@/components/boosts/open-in-cra";
import { site } from "@/content/site";
import { boostLinks, siteName } from "@/content/boosts";
import { boostPayload, gallerySubmitURL, problems, readBoostLink, shownStylesheet, summary, type SharedBoost } from "@/lib/boost-link";

type State = { status: "reading" } | { status: "none" } | { status: "ready"; boost: SharedBoost; payload: string };

/** The Boost in the address's #, read and shown in the browser; nothing is sent anywhere. */
export function SharedBoostView() {
  const [state, setState] = useState<State>({ status: "reading" });

  useEffect(() => {
    let current = true;
    const read = async () => {
      const boost = await readBoostLink(window.location.hash);
      // Repacked as the app does, so Open in Cra carries only what this page shows.
      const payload = boost ? await boostPayload(boost) : "";
      if (!current) return;
      setState(boost ? { status: "ready", boost, payload } : { status: "none" });
      document.title = `${boost ? `${boost.name} for ${siteName(boost.host)}` : "Shared Boost"} - ${site.name}`;
    };
    read();
    window.addEventListener("hashchange", read);
    return () => {
      current = false;
      window.removeEventListener("hashchange", read);
    };
  }, []);

  if (state.status === "reading") return <Container className="min-h-[40vh] max-w-[760px]" aria-busy="true" />;

  if (state.status === "none") {
    return (
      <Header
        eyebrow="Shared Boost"
        title="This link has no Boost in it"
        lede="It may have been cut short when it was copied. Ask for the link again, or copy all of it this time."
      />
    );
  }

  const { boost, payload } = state;
  const issues = problems(boost);
  const changes = summary(boost);

  return (
    <>
      <Header eyebrow={`A Boost for ${siteName(boost.host)}`} title={boost.name} lede={boost.about ?? `Changes how ${boost.host} looks, shared from ${site.name}.`} />
      <Container className="mt-[32px] flex max-w-[760px] flex-col gap-[32px]">
        {issues.length ? (
          <div className="rounded-[14px] border-[0.5px] border-black/25 bg-light-grey p-[20px]">
            <p className="text-[15px] font-medium text-black/80">Cra won’t add this Boost:</p>
            <ul className="mt-[8px] list-disc pl-[20px] text-[14px] text-black/60">
              {issues.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ) : (
          <OpenInCra payload={payload} withCopy={false} />
        )}

        <div>
          <p className="text-[15px] text-black/70">
            It changes how <span className="font-medium text-black/85">{boost.host}</span> looks. No code runs.
          </p>
          {changes.length ? (
            <ul className="mt-[12px] flex flex-wrap gap-[6px]">
              {changes.map((c) => (
                <li key={c} className="h-[28px] rounded-[20px] bg-light-grey px-[12px] text-[13px] leading-[28px] text-black/65">
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
          <details className="group mt-[16px] rounded-[14px] border-[0.5px] border-black/20 bg-white/60">
            <summary className="cursor-pointer list-none px-[18px] py-[14px] text-[14px] text-black/65 marker:hidden">
              <span className="group-open:hidden">Show the CSS Cra would put on {boost.host}</span>
              <span className="hidden group-open:inline">Hide the CSS</span>
            </summary>
            <pre className="overflow-x-auto border-t-[0.5px] border-black/15 px-[18px] py-[16px] font-mono text-[12px] leading-[1.6] whitespace-pre text-black/75">
              {shownStylesheet(boost)}
            </pre>
          </details>
        </div>

        {issues.length ? null : (
          <div className="rounded-[20px] border border-dashed border-black/25 p-[24px]">
            <h2 className="h3-serif text-black/85">Made this one?</h2>
            <p className="p2-body mt-[8px] max-w-[56ch] text-black/60">
              Send it to the gallery on {new URL(site.url).host}/boosts. GitHub opens with the Boost filled in as{" "}
              <code className="font-mono text-[13px]">boost.json</code>; add a line about what it does, your GitHub name and a page where it shows, then propose the
              change. A person reads every one before it’s listed.
            </p>
            <div className="mt-[16px] flex flex-wrap items-center gap-[16px]">
              <a
                href={gallerySubmitURL(site.githubUrl, boost)}
                target="_blank"
                rel="noreferrer"
                className="flex h-[44px] items-center gap-[6px] rounded-full bg-black px-[20px] text-[15px] text-white hover:bg-black/80"
              >
                Send to the Gallery
                <ArrowUpRight aria-hidden className="size-[16px] opacity-60" />
              </a>
              <a href={boostLinks.guide} target="_blank" rel="noreferrer" className="text-[14px] text-black/55 underline decoration-black/25 underline-offset-[3px] hover:text-black/85">
                What a gallery Boost may do
              </a>
            </div>
          </div>
        )}

        <p className="p2-body text-black/50">
          Shared with <IntentLink href="/" className="text-black/80 underline underline-offset-4">{site.name}</IntentLink>, the open-source browser for Mac. The Boost isn’t stored
          anywhere: everything on this page came from the link itself. More in the{" "}
          <IntentLink href="/boosts" className="text-black/80 underline underline-offset-4">
            Boosts gallery
          </IntentLink>
          .
        </p>
      </Container>
    </>
  );
}

function Header({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <Container className="flex max-w-[760px] flex-col gap-[16px]">
      <p className="caption text-black/50">{eyebrow}</p>
      <h1 className="h2-display break-words">{title}</h1>
      <p className="p1-body max-w-[60ch] text-black/60">{lede}</p>
    </Container>
  );
}
