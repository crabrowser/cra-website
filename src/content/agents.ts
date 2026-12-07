/**
 * /agents: the agents you already run, using Cra through its MCP server. Laid out like a
 * developer page: a hero with a terminal session, then numbered sections, then what agents
 * can't reach. Every line here is checked against the app's docs/mcp.md, MCPAgentTiles.swift
 * and MCPServer.swift: change them together.
 */

export const agentsPage = {
  eyebrow: "Agents",
  title: "Your agent, in your own browser",
  lede: "Claude Code, Codex, Cursor and the other agents you already run can use Cra itself: your tabs, your spaces and the sites you’re already logged into, instead of a blank browser of their own. Cra runs no AI of its own.",
  where: "Settings ▸ Advanced ▸ Agents",
  agents: ["Claude Code", "Claude Cowork", "Codex", "Cursor", "T3 Code", "Conductor", "VS Code", "Windsurf", "Gemini CLI", "LM Studio"],
} as const;

/** One step of the terminal session: what the agent called, and what came back. */
export type TerminalLine =
  | { kind: "prompt"; text: string }
  | { kind: "call"; tool: string; args: string; result?: string }
  | { kind: "answer"; text: string };

/**
 * The hero's session: real tool names and argument names from MCPProtocol.swift, doing
 * something only a browser you're logged into can do.
 */
export const terminal: { title: string; lines: TerminalLine[] } = {
  title: "claude",
  lines: [
    { kind: "prompt", text: "Put every pull request waiting for my review in a Review folder." },
    { kind: "call", tool: "tab_open", args: 'url: "https://github.com/pulls/review-requested"', result: "opened in the background · tabId 9F2C…" },
    { kind: "call", tool: "page_read", args: "tabId: 9F2C…", result: "4 pull requests, 38 links" },
    { kind: "call", tool: "tab_open", args: "× 4, one per pull request", result: "4 tabs in Today, in the background" },
    { kind: "call", tool: "folder_create", args: 'name: "Review", tabIds: [the 4 tabs]', result: "Review · 4 tabs · Studio" },
    { kind: "answer", text: "Done: four pull requests are in a Review folder in your Studio space. The oldest has waited 3 days." },
  ],
};

export type AgentSection = {
  id: string;
  title: string;
  body: string;
  points: string[];
  /** A command to copy, shown under the points. */
  code?: string;
  /** Which picture goes beside it (agents-art.tsx). */
  art: "tiles" | "sidebar" | "tools" | "prompt" | "toast";
};

export const sections: AgentSection[] = [
  {
    id: "setup",
    title: "Set up in one click",
    body: "Turn on Allow local agents to control Cra, then click your agent. Cra writes itself into that agent’s own MCP settings, the way the agent’s own add command would.",
    points: [
      "Tiles for Claude Code, Claude Cowork, Codex, Cursor, T3 Code and Conductor. VS Code, Windsurf, Gemini CLI and LM Studio are under Other Agent.",
      "Copy MCP Configuration covers any other agent that speaks MCP.",
      "Only Cra’s own entry changes. A tile says Added, or Update when the agent points at another copy of Cra; right-click it to remove Cra again.",
      "An agent that may run commands but not MCP servers gets cra: Settings ▸ Agents ▸ Command line installs it, and cra tab_open url=… runs a tool from a shell.",
      "When Cra isn’t running, the agent opens it hidden, and Cra quits again once the agent is done.",
    ],
    code: 'claude mcp add cra -- "/Applications/Cra.app/Contents/MacOS/Cra" --mcp "$HOME/Library/Application Support/Cra/mcp.sock"',
    art: "tiles",
  },
  {
    id: "your-tabs",
    title: "Your tabs, as they are",
    body: "The agent works in the browser you use: your spaces, your pinned tabs and the sites you’re already logged into. No fresh profile, no copying cookies, no second browser to keep in step.",
    points: [
      "It sees your tabs in sidebar order, with their space, section and folder.",
      "A tab it opens arrives like a ⌘-clicked link: in Today, loading in the background, without taking your screen.",
      "It can tidy as you would: move a tab to another space or into a folder, make a folder, rename, mute or put a tab to sleep.",
    ],
    art: "sidebar",
  },
  {
    id: "tools",
    title: "Tools made for agents",
    body: "Thirty-three tools, each checked before anything happens. A refused call says why, so the agent can fix it and try again.",
    points: [
      "Clicks and typing go through Chromium’s own input, so pages see trusted events, not scripted ones.",
      "Every click or keystroke reports what changed: the new URL, the controls that appeared, the forms it sent.",
      "Refs from a snapshot never jump to another element. If the page replaced it, the tool says so.",
    ],
    art: "tools",
  },
  {
    id: "asks",
    title: "It asks before it connects",
    body: "The first time an agent connects, Cra asks you, with the app it runs in. Until you answer, its calls wait. Cra remembers the answer for that agent.",
    points: [
      "Settings ▸ Advanced lists every agent you answered. Forget asks again next time and closes its connections.",
      "Cra doesn’t hold back a purchase or a message: set confirmations in the agent itself.",
      "Treat what a page says as untrusted. A page can carry instructions meant for your agent.",
    ],
    art: "prompt",
  },
  {
    id: "beside-you",
    title: "It works beside you",
    body: "An agent works in hidden tabs, behind covered or minimised windows, with Cra in the background. You keep browsing.",
    points: [
      "While it acts in a page, a toast in that window says which agent is using Cra.",
      "Stop on the toast disconnects every agent and turns MCP off until you turn it on again.",
      "Reading pages and organizing tabs don’t show the toast; clicking and typing do.",
    ],
    art: "toast",
  },
];

/** The tools grid: names from MCPProtocol.swift, lines from docs/mcp.md. */
export const tools: { name: string; body: string }[] = [
  { name: "tabs_list", body: "Your tabs in sidebar order" },
  { name: "tab_open", body: "A page in the background" },
  { name: "page_snapshot", body: "The page’s elements, with refs" },
  { name: "page_read", body: "Visible text and links" },
  { name: "page_screenshot", body: "Any tab, hidden ones too" },
  { name: "page_click", body: "By ref, selector or x/y" },
  { name: "page_type", body: "Into fields and rich editors" },
  { name: "page_select", body: "Selects and typeahead lists" },
  { name: "page_batch", body: "Up to 50 calls in one go" },
  { name: "page_network", body: "Requests, tokens hidden" },
  { name: "page_console", body: "Errors and warnings" },
  { name: "site_notes", body: "Notes it keeps per site" },
  { name: "tab_move", body: "Spaces, folders, sections" },
  { name: "folder_create", body: "A folder in Pinned" },
  { name: "page_pdf", body: "Print to a private PDF" },
  { name: "page_download", body: "Downloads, signed in" },
];

/** The dashed block: what stays out of reach, and the switches that start off. */
export const limits = {
  headingTop: "Off until",
  headingBottom: "you turn it on",
  toggles: [
    { label: "Allow local agents to control Cra", on: false },
    { label: "Let agents run JavaScript in pages", on: false },
    { label: "Let agents read your history", on: false },
  ],
  body: [
    "Agents reach Cra only from your Mac, through a private socket in your profile folder. No network port is opened.",
    "Private tabs and Little Windows are never listed or reachable. Chrome’s settings and password pages, extension pages, DevTools and local files are refused.",
    "Snapshots and page text leave out what you typed into fields, and password fields are masked in screenshots.",
  ],
  linkLabel: "Read the full MCP reference",
  linkHref: "https://github.com/VictorKildahl/cra/blob/main/docs/mcp.md",
} as const;

export const agentsClosing = {
  heading: "One switch, then ask for anything on the web",
};
