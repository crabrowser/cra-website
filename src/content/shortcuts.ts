/**
 * Default key bindings, mirrored from Sources/Cra/App/KeyBindings.swift.
 * Keys use the macOS glyphs. `say` is what you can type into the command bar
 * to run the action without a shortcut.
 */

export type Shortcut = { keys: readonly string[]; label: string; say?: readonly string[] };
export type ShortcutGroup = { title: string; items: readonly Shortcut[] };

export const shortcutGroups: readonly ShortcutGroup[] = [
  {
    title: "File",
    items: [
      { keys: ["⌘", "T"], label: "New tab", say: ["new tab"] },
      { keys: ["⌘", "N"], label: "New window" },
      { keys: ["⌃", "⌘", "N"], label: "Blank window, with a sidebar of its own", say: ["blank window"] },
      { keys: ["⌘", "⇧", "N"], label: "New incognito window", say: ["incognito"] },
      { keys: ["⌘", "⌥", "N"], label: "New Little Window", say: ["little window"] },
      { keys: ["⌃", "⇧", "E"], label: "New Easel", say: ["easel", "whiteboard"] },
      { keys: ["⌘", "⌥", "G"], label: "New ChatGPT message, with ChatGPT in the Command Bar on in Settings → AI → Max", say: ["chatgpt"] },
      { keys: ["⌘", "⇧", "T"], label: "Restore last closed tab", say: ["reopen", "undo close", "restore"] },
      { keys: ["⌘", "L"], label: "Open command bar, edit URL", say: ["url", "address", "command bar"] },
      { keys: ["⌘", "W"], label: "Close tab, or the window when no tab is open", say: ["close", "archive tab"] },
      { keys: ["⌘", "⇧", "W"], label: "Close window" },
      { keys: ["⌘", "⇧", "2"], label: "Capture page", say: ["capture", "screenshot"] },
      { keys: ["⌘", "⇧", "S"], label: "Save page as", say: ["save page", "download page"] },
      { keys: ["⌘", "P"], label: "Print" },
      { keys: [], label: "New folder", say: ["folder"] },
      { keys: [], label: "New space", say: ["space"] },
    ],
  },
  {
    title: "Edit",
    items: [
      { keys: ["⌘", "⇧", "C"], label: "Copy URL", say: ["copy link"] },
      { keys: ["⌘", "⌥", "⇧", "C"], label: "Copy URL as Markdown", say: ["markdown"] },
      { keys: ["⌃", "⌘", "⇧", "C"], label: "Copy URL as quote, with the selected text", say: ["quote", "highlight"] },
      { keys: ["⌘", "⌥", "V"], label: "Paste and go", say: ["paste and go", "open clipboard"] },
      { keys: ["⌘", "F"], label: "Find in page", say: ["find", "search page"] },
      { keys: ["⌘", "G"], label: "Find next" },
      { keys: ["⌘", "⇧", "G"], label: "Find previous" },
      { keys: ["⌘", "J"], label: "Jump to selection" },
    ],
  },
  {
    title: "View",
    items: [
      { keys: ["⌘", "S"], label: "Hide or show sidebar", say: ["sidebar"] },
      { keys: ["⌘", "⇧", "D"], label: "Hide or show the toolbar above the page", say: ["toolbar"] },
      { keys: ["⌘", "⌥", "R"], label: "Reader", say: ["reader", "article"] },
      { keys: ["⌘", "R"], label: "Refresh the page", say: ["refresh", "reload"] },
      { keys: ["⌘", "⇧", "R"], label: "Force refresh, ignoring the cache" },
      { keys: ["⌘", "."], label: "Stop loading" },
      { keys: ["⎋"], label: "Close a Peek, or exit full screen" },
      { keys: ["⌘", "0"], label: "Zoom to actual size", say: ["reset zoom"] },
      { keys: ["⌘", "="], label: "Zoom in" },
      { keys: ["⌘", "-"], label: "Zoom out" },
      { keys: ["⌃", "D"], label: "Developer Mode for this site", say: ["developer mode", "dev mode"] },
      { keys: ["⌘", "⌥", "U"], label: "View source" },
      { keys: ["⌘", "⌥", "I"], label: "Developer tools", say: ["devtools", "inspect", "console"] },
      { keys: ["⌘", "⌥", "C"], label: "Inspect elements" },
      { keys: ["⌘", "⌥", "J"], label: "JavaScript console" },
      { keys: [], label: "Picture in Picture", say: ["pip", "pop out", "video"] },
    ],
  },
  {
    title: "Split view",
    items: [
      { keys: ["⌃", "⇧", "="], label: "Add a split pane beside this tab", say: ["split", "split view"] },
      { keys: ["⌘", "⇧", "↑"], label: "Add a split pane on the right", say: ["right split", "split right"] },
      { keys: ["⌘", "⇧", "↓"], label: "Add a split pane below", say: ["bottom split", "split down"] },
      { keys: ["⌃", "⇧", "1–4"], label: "Go to split pane 1 to 4" },
      { keys: ["⌃", "⌘", "Arrow"], label: "Go to the split pane in that direction" },
      { keys: ["⌃", "⇧", "-"], label: "Close this split pane", say: ["close split", "close pane"] },
      { keys: [], label: "Separate page from split view", say: ["separate", "unsplit"] },
      { keys: [], label: "Flip split orientation", say: ["vertical split", "horizontal split", "flip split"] },
    ],
  },
  {
    title: "Tabs",
    items: [
      { keys: ["⌘", "D"], label: "Pin or unpin tab", say: ["pin", "unpin"] },
      { keys: ["⌘", "1–8"], label: "Go to tab 1 to 8", say: ["3. tab"] },
      { keys: ["⌘", "9"], label: "Go to the last tab" },
      { keys: ["⌘", "⌥", "↓"], label: "Next tab" },
      { keys: ["⌘", "⌥", "↑"], label: "Previous tab" },
      { keys: ["⌃", "Tab"], label: "Next recent tab" },
      { keys: ["⌃", "⇧", "Tab"], label: "Previous recent tab" },
      { keys: ["⌃", "⌥", "Tab"], label: "Next recent tab in all spaces" },
      { keys: ["⌃", "⌥", "⇧", "Tab"], label: "Previous recent tab in all spaces" },
      { keys: ["⌃", "Space"], label: "Reveal tab in sidebar", say: ["reveal", "find tab"] },
      { keys: ["⌘", "⌥", "T"], label: "New tab in this tab’s group or folder", say: ["tab in group", "tab in folder"] },
      { keys: ["⌘", "⇧", "K"], label: "Clear Today", say: ["clear", "tidy"] },
      { keys: [], label: "Add to favorites", say: ["favorite", "top app"] },
      { keys: [], label: "Rename tab", say: ["rename"] },
      { keys: [], label: "Duplicate tab", say: ["duplicate"] },
      { keys: [], label: "Reset pinned tab to its home page", say: ["reset", "home"] },
      { keys: [], label: "Mute or unmute tab", say: ["mute"] },
    ],
  },
  {
    title: "Spaces",
    items: [
      { keys: ["⌃", "1–9"], label: "Go to space 1 to 9" },
      { keys: ["⌃", "⌘", "1–9"], label: "Move tab to space 1 to 9" },
      { keys: ["⌘", "⌥", "→"], label: "Next space" },
      { keys: ["⌘", "⌥", "←"], label: "Previous space" },
      { keys: [], label: "Edit space: name, colour, emoji", say: ["theme", "color", "emoji", "edit space"] },
      { keys: [], label: "Delete space", say: ["delete space", "remove space"] },
    ],
  },
  {
    title: "History and windows",
    items: [
      { keys: ["⌘", "["], label: "Go back (also ⌘←)" },
      { keys: ["⌘", "]"], label: "Go forward (also ⌘→)" },
      { keys: ["⌘", "Y"], label: "View history", say: ["history", "browsing history"] },
      { keys: [], label: "View archive", say: ["archive", "closed tabs"] },
      { keys: ["⌘", "⇧", "L"], label: "Open library", say: ["library"] },
      { keys: ["⌘", "⇧", "J"], label: "View downloads", say: ["downloads"] },
      { keys: ["⌘", "O"], label: "Move a Little Window into a space" },
      { keys: ["⌘", "⇧", "O"], label: "Show a Little Window’s Open In menu" },
      { keys: [], label: "Close all Little Windows", say: ["close little"] },
    ],
  },
  {
    title: "App",
    items: [
      { keys: ["⌘", ","], label: "Settings", say: ["preferences", "settings"] },
      { keys: ["⌘", "E"], label: "Open extensions", say: ["extensions", "site controls"] },
      { keys: ["⌘", "⌥", "P"], label: "Open passwords", say: ["passwords", "logins"] },
      { keys: ["⌘", "⇧", "⌫"], label: "Clear browsing data", say: ["clear history", "clear browsing data"] },
      { keys: ["⌃", "⌘", "J"], label: "Join the next meeting from a calendar favorite", say: ["join", "meeting"] },
      { keys: [], label: "Set as default browser", say: ["default browser"] },
      { keys: [], label: "Import from another browser", say: ["import", "arc"] },
    ],
  },
];
