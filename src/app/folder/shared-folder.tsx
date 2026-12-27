"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Folder } from "lucide-react";
import { Container } from "@/components/site/container";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { allLinks, linkCount, readFolderLink, type FolderNode, type SharedFolder } from "@/lib/folder-link";

type State = { status: "reading" } | { status: "none" } | { status: "ready"; folder: SharedFolder };

/** The folder in the address's #, read and drawn in the browser; nothing is sent anywhere. */
export function SharedFolderView() {
  const [state, setState] = useState<State>({ status: "reading" });
  // The first tab Open All hasn't opened yet, once a browser has held some back.
  const [next, setNext] = useState<number | null>(null);

  useEffect(() => {
    let current = true;
    const read = () =>
      readFolderLink(window.location.hash).then((folder) => {
        if (!current) return;
        setNext(null);
        setState(folder ? { status: "ready", folder } : { status: "none" });
        document.title = `${folder ? folder.title : "Shared Folder"} - ${site.name}`;
      });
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
        eyebrow="Shared Folder"
        title="This link has no folder in it"
        lede="It may have been cut short when it was copied. Ask for the link again, or copy all of it this time."
      />
    );
  }

  const { folder } = state;
  const links = allLinks(folder.items);
  const count = linkCount(folder.items);

  // A browser lets one click open one tab: the rest open only once pop-ups are allowed for the
  // site, and window.open returns null for each one it holds back. The first click asks for every
  // tab, so the browser lists all it held back (Chrome's and Cra's blocked pop-ups button open
  // them from there); after that each click opens the next one, until all are open.
  const openAll = () => {
    if (next !== null) {
      const tab = window.open(links[next].url, "_blank");
      if (tab) tab.opener = null;
      setNext(next + 1 < links.length ? next + 1 : null);
      return;
    }
    let held: number | null = null;
    links.forEach((link, i) => {
      const tab = window.open(link.url, "_blank");
      if (tab) tab.opener = null;
      else held ??= i;
    });
    setNext(held);
  };

  return (
    <>
      <Header eyebrow="Shared Folder" title={folder.title} lede={`${count} ${count === 1 ? "tab" : "tabs"}, shared from ${site.name}.`} />
      <Container className="mt-[40px] max-w-[760px] md:mt-[48px]">
        {count > 1 ? (
          <div className="mb-[24px] flex flex-wrap items-center gap-x-[16px] gap-y-[8px]">
            <Button onClick={openAll} className="h-[44px] rounded-full bg-black px-[22px] text-[15px] text-white hover:bg-black/80">
              {next !== null ? `Open Tab ${next + 1} of ${links.length}` : "Open All"}
            </Button>
            {next !== null ? (
              <p className="p2-body text-black/60" role="status">
                Your browser opens one tab per click. To open them all at once, allow pop-ups for {new URL(site.url).host}.
              </p>
            ) : null}
          </div>
        ) : null}
        <Items items={folder.items} />
        <p className="p2-body mt-[48px] text-black/50">
          Shared with <IntentLink href="/" className="text-black/80 underline underline-offset-4">{site.name}</IntentLink>, the open-source browser
          for Mac. The folder isn&rsquo;t stored anywhere: everything on this page came from the link itself.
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

function Items({ items }: { items: FolderNode[] }) {
  return (
    <ul className="flex flex-col gap-[4px]">
      {items.map((node, i) =>
        node.kind === "link" ? (
          <li key={i}>
            <a
              href={node.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[52px] items-center gap-[14px] rounded-[12px] px-[12px] py-[8px] transition-colors hover:bg-black/[0.05] focus-visible:bg-black/[0.05] focus-visible:outline-none"
            >
              <Tile host={node.host} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[16px] leading-[22px] font-medium text-black/85">{node.title}</span>
                <span className="truncate text-[14px] leading-[20px] text-black/45">{node.host}</span>
              </span>
              <ArrowUpRight aria-hidden className="size-[18px] shrink-0 text-black/30 transition-colors group-hover:text-black/70" />
            </a>
          </li>
        ) : (
          <li key={i} className="mt-[12px]">
            <p className="flex items-center gap-[10px] px-[12px] py-[8px] text-[15px] font-medium text-black/60">
              <Folder aria-hidden className="size-[18px]" />
              <span className="truncate">{node.title}</span>
            </p>
            <div className="ml-[21px] border-l border-black/10 pl-[8px]">
              <Items items={node.items} />
            </div>
          </li>
        ),
      )}
    </ul>
  );
}

/**
 * The site's first letter on a colour from its name. Not its favicon: fetching one would tell
 * every site in the folder that this page was opened, before anyone clicks.
 */
function Tile({ host }: { host: string }) {
  let hash = 0;
  for (const c of host) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  return (
    <span
      aria-hidden
      className="flex size-[32px] shrink-0 items-center justify-center rounded-[8px] text-[15px] font-semibold text-white uppercase"
      style={{ backgroundColor: `oklch(0.62 0.13 ${hash % 360})` }}
    >
      {host.charAt(0)}
    </span>
  );
}
