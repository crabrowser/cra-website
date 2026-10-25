/** Help centre: short guides and answers. Facts come from the app's source and README. */

export type Guide = { slug: string; title: string; summary: string; steps: readonly string[] };

export const guides: readonly Guide[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary: "Install Cra, make a first space and bring your tabs over.",
    steps: [
      "Easiest: paste the one-line command from the download page into Terminal. It installs Cra in Applications and opens it, with no security prompts.",
      "Or download Cra.dmg and drag Cra to Applications. On first launch macOS says it could not verify the app: click Done, then System Settings → Privacy & Security → Open Anyway.",
      "Cra starts with one space. Press ⌘T and type where you want to go, or pick Import from Arc or Dia from the Cra menu to bring your existing sidebar.",
      "Press ⌘, for Settings: search engine, auto-archive window, whether new tabs open at the top of Today, and the toolbar.",
    ],
  },
  {
    slug: "spaces",
    title: "Spaces",
    summary: "One sidebar per project, each with its own colour.",
    steps: [
      "Create a space from the + at the bottom of the sidebar or by typing “space” in the command bar.",
      "Each space has its own pinned tabs and Today list. Favorites at the top are shared by every space.",
      "Switch with ⌃1 to ⌃9, ⌘⌥← and ⌘⌥→, or by clicking the emoji in the dock at the bottom.",
      "Edit a space’s name, colours and emoji from the command bar (“edit space”). One or two colours blend into the gradient; intensity and grain are adjustable.",
    ],
  },
  {
    slug: "tabs",
    title: "Pinned tabs, Today, favorites and folders",
    summary: "Where a tab lives says how long it stays.",
    steps: [
      "New tabs open in Today, at the top by default. They archive on their own after the window set in Settings.",
      "Press ⌘D to pin a tab. Pinned tabs keep a home URL: wander off following links, then choose Reset Pinned Tab to return.",
      "Rename any tab from its context menu or the command bar. The custom name wins over the page title.",
      "Drag a tab onto another to make a folder, or choose New Folder. Folders nest, move between spaces, and archive all their tabs at once when deleted.",
      "Add to Favorites puts a site in the grid at the top. Favorites are shared across spaces.",
    ],
  },
  {
    slug: "command-bar",
    title: "The command bar",
    summary: "One box for tabs, archive, history, sites and actions.",
    steps: [
      "⌘T opens the command bar for a new tab. ⌘L opens it to edit the current URL.",
      "Results come from open tabs, the archive, history, a bundled list of popular domains and every action in the app. Everything is computed on your Mac.",
      "Type a number followed by a dot, like “3.”, to jump to the third tab.",
      "The bar remembers what you picked for a query, so your usual choice rises to the top the next time you type the same prefix.",
    ],
  },
  {
    slug: "archive",
    title: "Archive, history and downloads",
    summary: "Closed is not gone.",
    steps: [
      "Closing a tab, clearing Today or letting a tab expire moves it to the archive with the reason it left.",
      "Press ⌘Y to open history and the archive. Search it, restore a tab, copy its link or remove it.",
      "Change the auto-archive window in Settings: 12 hours, 24 hours, 7 days or 30 days.",
      "⇧⌘L opens the Library and ⇧⌘J the downloads list.",
    ],
  },
  {
    slug: "import",
    title: "Importing from Arc or Dia",
    summary: "Bring spaces, tabs, archive and settings over.",
    steps: [
      "Choose Import from Arc or Dia in the Cra menu, or Settings → Import.",
      "From Arc, Cra reads StorableSidebar.json and StorableArchiveItems.json. From Dia, it reads the profile containers and bookmarks.",
      "Spaces with the same name merge, and tabs already in your sidebar are skipped, so it is safe to run again.",
      "For scripts: open \"cra://import?source=arc&archive=1&settings=1\".",
    ],
  },
  {
    slug: "account",
    title: "Account and sync",
    summary: "Optional. Settings sync and a sidebar backup.",
    steps: [
      "Cra works fully signed out. Sign in from Settings → Account with email and password or with Google.",
      "When signed in, your settings sync on change, and your sidebar is backed up every ten minutes while the app runs. Back Up Now forces one.",
      "Restore lists the backups per device and replaces the current sidebar with the one you choose.",
      "Sign Out removes the session from this Mac. See the privacy page for what is stored and where.",
    ],
  },
  {
    slug: "shortcuts",
    title: "Changing shortcuts",
    summary: "Every action is rebindable.",
    steps: [
      "Cra ships with Arc’s defaults. The full list is on the shortcuts page.",
      "Overrides live in ~/Library/Application Support/Cra/keybindings.json as a map from action id to shortcuts.",
      "Like Chrome, web pages get the first chance at shortcuts that are not reserved, so ⌘F in Google Docs still finds in the document.",
    ],
  },
  {
    slug: "scripting",
    title: "Scripting with cra://",
    summary: "Drive the app from a shell or another app.",
    steps: [
      "open \"cra://action/newTab\" runs any action id from the shortcuts page.",
      "open \"cra://commandbar?query=github\" opens the command bar with text; add &mode=edit to edit the current URL.",
      "open \"cra://open?url=https://example.com&background=1\" opens a URL, optionally without switching to it.",
      "open \"cra://dismiss\" closes sheets, the command bar and the find bar.",
    ],
  },
  {
    slug: "data",
    title: "Where your data lives",
    summary: "Plain files you can read, back up or delete.",
    steps: [
      "Everything is under ~/Library/Application Support/Cra.",
      "The sidebar, spaces and archive are JSON files, with timestamped copies kept as a local safety net.",
      "keybindings.json holds your shortcut overrides. favicons holds cached site icons. chromium.log holds the engine log.",
      "The Chromium folder is a standard Chrome-style profile: history, cookies and cache for the pages you visit.",
      "Deleting the folder resets Cra completely.",
    ],
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    summary: "The usual fixes.",
    steps: [
      "“Apple could not verify Cra is free of malware”: early access builds are not notarized yet. Click Done, open System Settings → Privacy & Security, click Open Anyway and confirm. Or install with the Terminal command on the download page, which skips this.",
      "A page misbehaves: ⌘⇧R forces a refresh ignoring the cache, and ⌘⌥I opens the same DevTools as Chrome.",
      "The sidebar looks wrong after an import: restore a sidebar backup from Settings → Account, or quit Cra and restore one of the timestamped JSON copies in Application Support.",
      "Something else: open an issue on GitHub with the chromium.log from Application Support attached.",
    ],
  },
];

export const faq: readonly { q: string; a: string }[] = [
  { q: "Is Cra free?", a: "Yes. Cra is free and open source. The optional account is free too." },
  { q: "Which Macs does it run on?", a: "macOS 14 Sonoma or later on Apple silicon. Intel builds are on the roadmap; the build script pins arm64 today." },
  { q: "Is this Arc?", a: "No. Cra is an independent project inspired by Arc’s sidebar model and keeps Arc’s default shortcuts. It is not affiliated with The Browser Company." },
  { q: "What renders the pages?", a: "Chromium Embedded Framework, the same engine family as Chrome, with Chrome’s DevTools. Browser extensions are not supported." },
  { q: "Do I need an account?", a: "No. Signing in adds settings sync and sidebar backups. Everything else works signed out." },
  { q: "Does Cra collect analytics?", a: "No. There is no telemetry in the app and no analytics on this website." },
  { q: "Can I bring my tabs from Arc or Dia?", a: "Yes, from the Cra menu or Settings → Import. Spaces merge by name and existing tabs are skipped." },
];
