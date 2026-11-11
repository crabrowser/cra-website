import Image from "next/image";
import { LogoMark } from "@/components/site/logo";
import { CraWindow } from "./cra-window";
import { studioPinned } from "./demo";
import { Canvas, PageLines, palette, SpaceBackground, SpaceHeader, SpaceList, themes, u, WindowFrame, type Row } from "./primitives";
import { terminal, tools, type AgentSection } from "@/content/agents";

/*
 * The /agents pictures. The tiles are a capture of the real Settings pane (0.1.39's release
 * still); the dialog, toast and sidebar are redrawn from the app's source: AppDialog.swift and
 * DialogComponents.swift (#161C2F card, 450 pt wide, 38.5 pt in), ShinyToast.swift (42 pt pill,
 * 10 pt corners, 8 pt from the page's top and 9 pt from its right) and the sidebar kit.
 */

/** A terminal running an agent that calls Cra's tools. Not Cra's UI: the agent's side. */
export function TerminalArt() {
  return (
    <div className="overflow-hidden rounded-[14px] bg-[#16171d] text-left font-mono text-[12px] leading-[1.65] text-white/80 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/20 md:text-[13.5px]">
      <div className="relative flex h-[34px] items-center border-b border-white/8 px-[14px]">
        <span className="flex gap-[8px]" aria-hidden>
          <span className="size-[12px] rounded-full bg-[#ff5f57]" />
          <span className="size-[12px] rounded-full bg-[#febc2e]" />
          <span className="size-[12px] rounded-full bg-[#28c840]" />
        </span>
        <span className="absolute inset-x-0 text-center text-[12px] text-white/40">{terminal.title}</span>
      </div>
      <ol className="flex flex-col gap-[10px] px-[16px] py-[18px] md:px-[24px] md:py-[22px]">
        {terminal.lines.map((line, i) => {
          if (line.kind === "prompt") {
            return (
              <li key={i} className="flex gap-[10px] text-white">
                <span className="text-white/40" aria-hidden>
                  ›
                </span>
                <span>{line.text}</span>
              </li>
            );
          }
          if (line.kind === "answer") {
            return (
              <li key={i} className="flex gap-[10px] pt-[4px] text-white/90">
                <span className="text-[#7c9bff]" aria-hidden>
                  ●
                </span>
                <span>{line.text}</span>
              </li>
            );
          }
          return (
            <li key={i} className="flex gap-[10px]">
              <span className="text-[#5ad08a]" aria-hidden>
                ●
              </span>
              <span className="min-w-0">
                <span className="text-white/45">cra · </span>
                <span className="font-medium text-white">{line.tool}</span>
                <span className="break-words text-white/55"> ({line.args})</span>
                {line.result ? (
                  <span className="block text-white/40">
                    <span aria-hidden>└ </span>
                    {line.result}
                  </span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Settings ▸ Advanced ▸ Agents, captured from the app. */
function TilesArt() {
  return (
    <Image
      src="/releases/0.1.39/agents.png"
      alt="Settings ▸ Advanced ▸ Agents: Allow local agents to control Cra switched on, and Add Cra to an agent with tiles for Claude Code, Claude Cowork, Codex, Cursor, T3 Code and Conductor, Other Agent and Copy MCP Configuration"
      width={1520}
      height={994}
      sizes="(min-width: 768px) 600px, 100vw"
      className="h-auto w-full"
    />
  );
}

/** The Studio space after the hero's session: a Review folder of four pull requests in Pinned. */
const reviewRows: Row[] = [
  studioPinned[0],
  { kind: "folder", title: "Review", open: true },
  { kind: "tab", title: "Sidebar: keep the pinned split on drop", site: "github", depth: 1 },
  { kind: "tab", title: "Fix Peek origin on shadow roots", site: "github", depth: 1 },
  { kind: "tab", title: "Settings: ⌘W closes Settings", site: "github", depth: 1 },
  { kind: "tab", title: "Docs: MCP agent tiles", site: "github", depth: 1 },
  { kind: "tab", title: "Hacker News", site: "hackernews" },
];

function SidebarArt() {
  const theme = themes.studio;
  const p = palette(theme);
  return (
    <Canvas width={300} height={420} className="mx-auto max-w-[420px]">
      <WindowFrame>
        <SpaceBackground p={p}>
          <div className="absolute inset-0 flex flex-col" style={{ paddingTop: u(16) }}>
            <div style={{ padding: `0 ${u(10)} ${u(3)}` }}>
              <SpaceHeader theme={theme} p={p} />
            </div>
            <SpaceList pinned={reviewRows} today={[{ kind: "tab", title: "Pull requests · GitHub", site: "github" }]} p={p} newTab={false} />
          </div>
        </SpaceBackground>
      </WindowFrame>
    </Canvas>
  );
}

function ToolsArt() {
  return (
    <ul className="grid grid-cols-2 gap-[8px] sm:grid-cols-2">
      {tools.map((t) => (
        <li key={t.name} className="flex min-w-0 flex-col gap-[2px] rounded-[10px] border-[0.5px] border-black/15 bg-white/70 px-[12px] py-[9px]">
          <span className="truncate font-mono text-[12.5px] text-black/85">{t.name}</span>
          <span className="truncate text-[12.5px] text-black/50">{t.body}</span>
        </li>
      ))}
    </ul>
  );
}

/** AppDialog: "Let “Claude Code” use Cra?", Don’t Allow (ESC) and Allow (↩). */
function PromptArt() {
  return (
    <Canvas width={450} height={306} className="mx-auto max-w-[480px]">
      <div
        className="absolute inset-0 flex flex-col"
        style={{ background: "#161C2F", borderRadius: u(16), padding: `${u(38.5)} ${u(38.5)} ${u(28)}`, boxShadow: `0 0 0 ${u(1)} rgb(255 255 255 / 0.12), 0 ${u(20)} ${u(50)} rgb(0 0 0 / 0.3)` }}
      >
        <span className="block [&>svg]:size-full" style={{ width: u(61), height: u(61) }}>
          <LogoMark />
        </span>
        <p style={{ marginTop: u(17.5), fontSize: u(17.5), fontWeight: 600, color: "#fff" }}>Let “Claude Code” use Cra?</p>
        <p style={{ marginTop: u(16), fontSize: u(14), lineHeight: 1.35, color: "#B8B9C4" }}>
          While it runs, it can open tabs, read your pages and act in them, signed in as you. It’s asking from Terminal. You can take this back in Settings ▸ Advanced.
        </p>
        <div className="flex justify-end" style={{ marginTop: u(38), gap: u(7), marginRight: u(-10.5) }}>
          <DialogButton title="Don’t Allow" keyLabel="ESC" />
          <DialogButton title="Allow" keyLabel="↩" accent />
        </div>
      </div>
    </Canvas>
  );
}

function DialogButton({ title, keyLabel, accent }: { title: string; keyLabel: string; accent?: boolean }) {
  return (
    <span
      className="flex items-center"
      style={{ height: u(37), gap: u(9), padding: `0 ${u(12)} 0 ${u(12.5)}`, borderRadius: u(8), background: accent ? "#3239FB" : "#302F60" }}
    >
      <span style={{ fontSize: u(13), fontWeight: 500, color: accent ? "#fff" : "#EBEBEF" }}>{title}</span>
      <span
        className="flex items-center justify-center"
        style={{
          minWidth: u(27),
          height: u(19),
          padding: keyLabel === "↩" ? 0 : `0 ${u(2)}`,
          borderRadius: u(5),
          fontSize: u(keyLabel === "↩" ? 13 : 11),
          fontWeight: 700,
          color: accent ? "#EDEDFF" : "#B7B7DD",
          background: accent ? "#464DFB" : "#4E4C77",
          boxShadow: accent ? `inset 0 0 0 ${u(1)} #6B71FE` : undefined,
        }}
      >
        {keyLabel}
      </span>
    </span>
  );
}

/** A Cra window with the agent toast at the page's top right. */
function ToastArt() {
  return (
    <CraWindow
      theme={themes.studio}
      width={680}
      height={460}
      sidebarWidth={220}
      favorites={null}
      pinned={reviewRows.slice(0, 2)}
      today={[
        { kind: "tab", title: "Instrument Serif – Google Fonts", site: "globe", selected: true },
        { kind: "tab", title: "Pull requests · GitHub", site: "github" },
      ]}
      toolbar={{ host: "fonts.google.com", path: "/specimen/Instrument+Serif" }}
      page={
        <div className="absolute inset-0" style={{ padding: u(40) }}>
          <PageLines lines={[45, 100, 94, 88, 60]} />
          <div className="flex" style={{ marginTop: u(28), gap: u(16) }}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="flex-1" style={{ height: u(120), borderRadius: u(8), background: "rgb(0 0 0 / 0.05)" }} />
            ))}
          </div>
          <div
            className="absolute flex items-center"
            style={{
              top: u(8),
              right: u(9),
              height: u(42),
              gap: u(10),
              padding: `0 ${u(8)} 0 ${u(12)}`,
              borderRadius: u(10),
              background: "linear-gradient(180deg, #ecebf0, #dcdbe2)",
              boxShadow: `inset 0 0 0 ${u(1)} rgb(0 0 0 / 0.12), 0 ${u(6)} ${u(18)} rgb(0 0 0 / 0.12)`,
            }}
          >
            <span style={{ fontSize: u(14), fontWeight: 500, color: "#000" }}>Claude Code is using Cra</span>
            <span className="flex items-center" style={{ height: u(26), padding: `0 ${u(10)}`, borderRadius: u(13), background: "rgb(0 0 0 / 0.08)", fontSize: u(13), fontWeight: 600, color: "#000" }}>
              Stop
            </span>
          </div>
        </div>
      }
    />
  );
}

export function AgentsArt({ kind }: { kind: AgentSection["art"] }) {
  switch (kind) {
    case "tiles":
      return <TilesArt />;
    case "sidebar":
      return <SidebarArt />;
    case "tools":
      return <ToolsArt />;
    case "prompt":
      return <PromptArt />;
    case "toast":
      return <ToastArt />;
  }
}
