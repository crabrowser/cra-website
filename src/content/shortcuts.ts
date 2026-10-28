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
      { keys: ["⌘", "⇧", "N"], label: "New incognito window", say: ["incognito"] },
      { keys: ["⌘", "⌥", "N"], label: "New Little Window", say: ["little window"] },
      { keys: ["⌘", "⇧", "T"], label: "Restore last closed tab", say: ["reopen", "undo close", "restore"] },
      { keys: ["⌘", "L"], label: "Open command bar, edit URL", say: ["url", "address", "command bar"] },
      { keys: ["⌘", "W"], label: "Close tab, or the window when no tab is open", say: ["close", "archive tab"] },
      { keys: ["⌘", "⇧", "W"], label: "Close window" },
      { keys: ["⌘", "⇧", "2"], label: "Capture page", say: ["capture", "screenshot"] },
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
      { keys: ["⌘", "F"], label: "Find in page", say: ["find", "search page"] },
      { keys: ["⌘", "G"], label: "Find next" },
      { keys: ["⌘", "⇧", "G"], label: "Find previous" },
    ],
  },
  {
    title: "View",
    items: [
      { keys: ["⌘", "S"], label: "Hide or show sidebar", say: ["sidebar"] },
      { keys: ["⌘", "⇧", "D"], label: "Hide or show the toolbar above the page", say: ["toolbar"] },
      { keys: ["⌘", "R"], label: "Refresh the page", say: ["refresh", "reload"] },
      { keys: ["⌘", "⇧", "R"], label: "Force refresh, ignoring the cache" },
      { keys: ["⌘", "."], label: "Stop loading" },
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
      { keys: ["⌃", "⇧", "-"], label: "Close this split pane", say: ["close split", "close pane"] },
      { keys: [], label: "Separate page from split view", say: ["separate", "unsplit"] },
      { keys: [], label: "Flip split orientation", say: ["vertical split", "horizontal split", "flip split"] },
    ],
  },
  {
    title: "Tabs",
    items: [
      { keys: ["⌘", "D"], label: "Pin or unpin tab", say: ["pin", "unpin"] },
      { keys: ["⌘", "1–9"], label: "Go to tab 1 to 9", say: ["3. tab"] },
      { keys: ["⌘", "⌥", "↓"], label: "Next tab" },
      { keys: ["⌘", "⌥", "↑"], label: "Previous tab" },
      { keys: ["⌃", "Tab"], label: "Switch between recent tabs" },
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
      { keys: ["⌘", "Y"], label: "View history and archive", say: ["archive", "history", "closed tabs"] },
      { keys: ["⌘", "⇧", "L"], label: "Open library", say: ["library"] },
      { keys: ["⌘", "⇧", "J"], label: "View downloads", say: ["downloads"] },
      { keys: ["⌘", "O"], label: "Move a Little Window into a space" },
      { keys: [], label: "Close all Little Windows", say: ["close little"] },
    ],
  },
  {
    title: "App",
    items: [
      { keys: ["⌘", ","], label: "Settings", say: ["preferences", "settings"] },
      { keys: [], label: "Set as default browser", say: ["default browser"] },
      { keys: [], label: "Import from another browser", say: ["import", "arc", "dia"] },
    ],
  },
];
