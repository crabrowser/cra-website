import { ChevronLeft, ChevronRight, FileJson, Folder, LayoutList } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { CommandBar } from "./illustrations";
import { Canvas, ContentCard, PageLines, palette, SpaceBackground, SpaceHeader, SpaceList, Sym, themes, Toolbar, TrafficLights, u, WindowFrame } from "./primitives";

/*
 * Pictures for /arc-alternative that nothing else draws: the command bar over a space, a
 * Live Folder of pull requests, and a data folder in Finder: Cra's, its files named as in the
 * app (Persistence.swift keeps them in ~/Library/Application Support/Cra), or the one Arc
 * leaves behind, its names read from a real ~/Library/Application Support/Arc.
 */

/** The top of a window, cut off by the card: rounded top corners only, like the home page's feature art. */
function Crop({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <WindowFrame style={{ borderRadius: `${u(16)} ${u(16)} 0 0`, bottom: u(-20), ...style }}>{children}</WindowFrame>;
}

/** ⌘T over the Studio space: the command bar as it opens on a page, running off the card like the DMG window. */
export function ShortcutsArt() {
  const p = palette(themes.studio);
  return (
    <Canvas width={560} height={420}>
      <Crop>
        <SpaceBackground p={p}>
          <TrafficLights />
          <div className="absolute bg-white" style={{ left: u(10), right: 0, top: u(44), bottom: 0, borderRadius: u(8), opacity: 0.85 }} />
          <CommandBar highlight={p.commandHighlight} at={{ left: 34, top: 78 }} />
        </SpaceBackground>
      </Crop>
    </Canvas>
  );
}

/** A Live Folder of pull requests in the Reading space, beside the page it opened. */
export function LiveFolderArt() {
  const p = palette(themes.reading);
  const side = 300;
  return (
    <Canvas width={720} height={400}>
      <Crop>
        <SpaceBackground p={p}>
          <div className="absolute inset-y-0 left-0" style={{ width: u(side), paddingTop: u(44) }}>
            <div style={{ padding: `0 ${u(10)} ${u(3)}` }}>
              <SpaceHeader theme={themes.reading} p={p} />
            </div>
            <SpaceList
              p={p}
              newTab={false}
              pinned={[
                { kind: "folder", title: "Pull requests", open: true, count: 3 },
                { kind: "tab", title: "Update the release checklist", subtitle: "Review requested", site: "github", depth: 1 },
                { kind: "tab", title: "Add a test for the sync pass", subtitle: "Opened by you", site: "github", depth: 1, selected: true },
                { kind: "tab", title: "Tidy the sidebar code", subtitle: "Opened by you", site: "github", depth: 1 },
                { kind: "folder", title: "Reading list" },
              ]}
              today={[]}
            />
          </div>
          <ContentCard left={side} toolbar={<Toolbar host="github.com" path="/pulls" />}>
            <div style={{ padding: `${u(28)} ${u(32)}` }}>
              <PageLines lines={[46, 100, 92, 0, 96, 80, 0, 88]} />
            </div>
          </ContentCard>
          <TrafficLights />
        </SpaceBackground>
      </Crop>
    </Canvas>
  );
}

const dataFolders = {
  Cra: {
    files: ["archive.json", "boosts.json", "history.json", "keybindings.json", "settings.json", "sidebar.json", "windows.json"],
    selected: "sidebar.json",
  },
  Arc: {
    files: ["boosts", "Captures", "StorableArchiveItems.json", "StorableKeyBindings.json", "StorableSidebar.json", "StorableWindows.json", "User Data"],
    selected: "StorableSidebar.json",
  },
};

/** An app's data folder in a Finder list, with the file that holds the sidebar picked. */
export function DataFolderArt({ app = "Cra" }: { app?: keyof typeof dataFolders }) {
  const { files, selected } = dataFolders[app];
  const ink = "rgb(0 0 0 / 0.85)";
  const dim = "rgb(0 0 0 / 0.45)";
  return (
    <Canvas width={560} height={501}>
      <div className="absolute" style={{ left: u(36), right: u(36), top: u(82), height: u(336) }}>
        <WindowFrame style={{ background: "#fff" }}>
          <div className="relative flex items-center" style={{ height: u(52), background: "rgb(246 246 246)", borderBottom: `${u(0.5)} solid rgb(0 0 0 / 0.1)`, paddingLeft: u(84), gap: u(10) }}>
            <TrafficLights top={19} left={16} />
            <span className="flex" style={{ gap: u(2) }}>
              <Sym icon={ChevronLeft} size={15} weight={2} color={dim} />
              <Sym icon={ChevronRight} size={15} weight={2} color="rgb(0 0 0 / 0.2)" />
            </span>
            <span style={{ fontSize: u(14), fontWeight: 700, color: ink }}>{app}</span>
            <span className="ml-auto flex items-center" style={{ paddingRight: u(16) }}>
              <Sym icon={LayoutList} size={14} weight={1.8} color={dim} />
            </span>
          </div>
          <div className="flex items-center" style={{ height: u(26), padding: `0 ${u(16)}`, fontSize: u(11), color: dim, borderBottom: `${u(0.5)} solid rgb(0 0 0 / 0.08)` }}>
            <span className="flex-1">Name</span>
            <span style={{ width: u(70) }}>Kind</span>
          </div>
          <div className="flex flex-col" style={{ padding: `${u(4)} ${u(8)}` }}>
            {files.map((name, i) => {
              const on = name === selected;
              const isFile = name.endsWith(".json");
              return (
                <div
                  key={name}
                  className="flex items-center"
                  style={{
                    height: u(30),
                    padding: `0 ${u(8)}`,
                    gap: u(8),
                    borderRadius: u(6),
                    background: on ? "#2563eb" : i % 2 ? "rgb(0 0 0 / 0.03)" : undefined,
                    color: on ? "#fff" : ink,
                    fontSize: u(13),
                  }}
                >
                  {isFile ? (
                    <Sym icon={FileJson} size={14} weight={1.6} color={on ? "#fff" : "rgb(0 0 0 / 0.5)"} />
                  ) : (
                    <Sym icon={Folder} size={14} weight={1.6} color="#3b82f6" fill="rgb(59 130 246 / 0.25)" />
                  )}
                  <span className="flex-1">{name}</span>
                  <span style={{ width: u(70), color: on ? "rgb(255 255 255 / 0.85)" : dim }}>{isFile ? "JSON" : "Folder"}</span>
                </div>
              );
            })}
          </div>
          <div
            className="absolute inset-x-0 bottom-0 flex items-center"
            style={{ height: u(28), padding: `0 ${u(14)}`, gap: u(6), fontSize: u(11), color: dim, background: "rgb(246 246 246)", borderTop: `${u(0.5)} solid rgb(0 0 0 / 0.08)` }}
          >
            {["Library", "Application Support", app].map((part, i) => (
              <span key={part} className="flex items-center" style={{ gap: u(6) }}>
                {i > 0 ? <span>›</span> : null}
                <Sym icon={Folder} size={10} weight={1.8} color="#3b82f6" fill="rgb(59 130 246 / 0.25)" />
                {part}
              </span>
            ))}
          </div>
        </WindowFrame>
      </div>
    </Canvas>
  );
}
