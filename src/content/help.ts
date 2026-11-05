/** Help centre: short guides and answers. Facts come from the app's source and README. */

export type Guide = { slug: string; title: string; summary: string; steps: readonly string[] };

export const guides: readonly Guide[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary: "Install Cra, bring your browser over and make it your default.",
    steps: [
      "Download Cra.dmg, open it and drag Cra to Applications. Cra is signed and notarized by Apple, so it opens like any other app.",
      "Prefer Terminal? curl -fsSL https://raw.githubusercontent.com/VictorKildahl/cra/main/scripts/install.sh | bash puts the latest Cra in Applications and opens it.",
      "The first launch walks you through setting Cra as your default browser, turning on ad and tracker blocking, and importing from the browser you use now. Every step can be skipped.",
      "Press ⌘T and type where you want to go. Press ⌘, for Settings: search engine, auto-archive, Picture in Picture, Little Windows, extensions and shortcuts.",
    ],
  },
  {
    slug: "spaces",
    title: "Spaces",
    summary: "One sidebar per project, each with its own colour.",
    steps: [
      "Create a space from the + at the bottom of the sidebar or by typing “space” in the command bar.",
      "Each space has its own favorites, pinned tabs and Today list.",
      "Switch with ⌃1 to ⌃9, ⌘⌥← and ⌘⌥→, or by clicking the emoji in the dock at the bottom.",
      "Edit a space’s name, colours and emoji from the command bar (“edit space”). One or two colours blend into the gradient; intensity and grain are adjustable.",
    ],
  },
  {
    slug: "tabs",
    title: "Pinned tabs, Today, favorites and folders",
    summary: "Where a tab lives says how long it stays.",
    steps: [
      "New tabs open in Today, at the top by default. They archive on their own after the time set in Settings → Tabs.",
      "Press ⌘D to pin a tab. Pinned tabs keep a home URL: wander off following links, then choose Reset Pinned Tab to return.",
      "Rename any tab from its context menu or the command bar. The custom name wins over the page title.",
      "Drag a tab onto another to make a folder, or choose New Folder. Folders nest, move between spaces, and archive all their tabs at once when deleted.",
      "Add to Favorites puts a site in the grid at the top. Favorites are shared across spaces.",
      "⌘S hides the sidebar. Move the pointer to the window’s left edge and it slides back in over the page until you move away.",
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
    slug: "split-view",
    title: "Split view",
    summary: "Up to four tabs side by side in one window.",
    steps: [
      "Press ⌃⇧= or type “split” in the command bar to open an empty pane beside the current tab, then type where to go. Repeat for up to four panes.",
      "Drag the gap between two panes to resize them. Choose Flip Split View Orientation to stack them vertically instead.",
      "A split lives in the sidebar as one row, so it comes back exactly as you left it, and archives like any tab.",
      "⌃⇧- closes the focused pane. Separate Page from Split View turns it back into a tab of its own.",
    ],
  },
  {
    slug: "little-windows",
    title: "Little Windows",
    summary: "Links from other apps open small and leave no trace.",
    steps: [
      "Clicking a link in Mail, Slack or any other app opens it in a Little Window: a small window with no sidebar, so it does not add to your tabs.",
      "Close it with ⌘W when you are done; the page goes to the archive in case you need it again.",
      "Press ⌘O, or click the Open in button at the top, to move the page into a space as a Today tab. The page stays loaded.",
      "⌥⌘N opens an empty Little Window. Turn the link routing off in Settings → Tabs if you want links in the main window.",
    ],
  },
  {
    slug: "picture-in-picture",
    title: "Picture in Picture",
    summary: "Keep a video playing while you work.",
    steps: [
      "Choose View → Picture in Picture, type “pip” in the command bar, or right-click a video.",
      "The video floats in the top-right corner of the screen. Drag it anywhere and resize it from its edges.",
      "Hover it for close, back to the tab, play or pause, and 15-second skips.",
      "Switch away from a tab while its video plays and it pops out on its own; return to the tab and the video goes back. Turn this off in Settings → Tabs.",
    ],
  },
  {
    slug: "extensions",
    title: "Extensions",
    summary: "Chrome extensions, in a menu in the toolbar.",
    steps: [
      "Open the Chrome Web Store from the extensions menu (the puzzle piece in the toolbar) and install as you would in Chrome.",
      "To use an extension you built or downloaded, choose Settings → Extensions → Add Unpacked Extension and pick the folder that holds manifest.json.",
      "Extensions you have in Chrome, Brave, Edge or another Chromium browser can come along when you import.",
      "Run an extension from the menu, or pin it so its icon sits in the toolbar. Removing one is in Settings → Extensions. Extensions load when Cra starts.",
      "An extension that opens a side panel, such as MetaMask, shows it beside the page. Drag its edge to resize it; its ✕ or the extension’s button closes it.",
    ],
  },
  {
    slug: "protected-media",
    title: "Spotify, Netflix and other protected media",
    summary: "Why some services play in Safari’s engine inside Cra.",
    steps: [
      "Spotify, Netflix, Disney+, Prime Video, Max, Hulu, Apple TV, Apple Music and other services protect their media with DRM. Their licence servers refuse Chromium browsers that lack Google’s Verified Media Path certificate, which is paid and which Cra doesn’t have, so in Cra’s Chromium they skip tracks or show errors such as Disney+’s error 83.",
      "So their players open in Safari’s engine (WebKit) inside Cra, where Apple’s FairPlay plays them. The page sits in your tab, split view, Little Window and Picture in Picture like any other. Everything else stays in Chromium.",
      "The first time a service plays, a note says so; Why? opens the Site Control Center, which shows a Protected Media card for the page.",
      "What’s different on those pages: you sign in to each service once more, because Safari’s engine keeps its own cookies (one store per profile); Chrome extensions, including password managers’ autofill, don’t run there; Develop → Developer Tools opens Web Inspector; and a video goes full screen the way it does in Safari.",
      "Another site that asks for DRM gets a Safari’s Engine switch in its Site Control Center. Turn it on and the site plays in Safari’s engine from then on; turn it off on a listed service to take it back to Chromium.",
      "Nothing about this leaves your Mac: FairPlay comes with macOS, and Cra sends nothing to anyone to make it work.",
    ],
  },
  {
    slug: "archive",
    title: "Archive, history and downloads",
    summary: "Closed is not gone.",
    steps: [
      "Closing a tab, clearing Today or letting a tab expire moves it to the archive.",
      "Press ⌘Y to open history and the archive. Search it, restore a tab, copy its link or remove it.",
      "Change when tabs archive in Settings → Tabs: 12 hours, 24 hours, 7 days or 30 days, or switch auto-archive off.",
      "⇧⌘L opens the Library and ⇧⌘J the downloads list.",
    ],
  },
  {
    slug: "import",
    title: "Importing from another browser",
    summary: "Spaces, tabs, passwords, sign-ins and extensions.",
    steps: [
      "Cra offers to import on first launch. Later, choose Import in the Cra menu or Settings → Advanced → Import from Another Browser.",
      "From Arc and Dia, Cra brings your spaces, pinned tabs, folders, favorites and archive. Spaces with the same name merge and tabs you already have are skipped, so it is safe to run again.",
      "From Chrome, Brave, Edge, Opera, Vivaldi, Helium and Chromium, each profile becomes a space with its bookmarks bar pinned and its last open tabs in Today. Passwords, sign-ins and extensions can come too; macOS asks once to unlock that browser’s saved data.",
      "From Firefox and Zen, Cra brings bookmarks and open tabs. For passwords, export them from Firefox (Settings → Passwords → ⋯ → Export Passwords) and drop the file in.",
      "Safari keeps its data locked away, so export it first (File → Export Browsing Data to File in Safari) and drop the file in. Bookmarks and passwords come along.",
      "Everything is read on your Mac and written into Cra’s own files. Nothing is uploaded.",
    ],
  },
  {
    slug: "privacy",
    title: "Ad and tracker blocking",
    summary: "On by default, with nothing to configure.",
    steps: [
      "Cra cancels requests to more than 22,000 known ad and tracker domains before they load.",
      "Requests that belong to the site you are on are left alone, so logins and embedded content keep working.",
      "Turn it off or on in Settings → Privacy.",
      "The list combines AdAway’s default blocklist and Anudeep’s adservers list, and ships inside the app. Nothing is downloaded or reported.",
    ],
  },
  {
    slug: "shortcuts",
    title: "Changing shortcuts",
    summary: "Every action is rebindable.",
    steps: [
      "Cra ships with Arc’s defaults. The full list is on the shortcuts page.",
      "Open Settings → Shortcuts, click a shortcut and press the new keys. Esc cancels, ⌫ removes it, and conflicts are flagged.",
      "Overrides are saved in ~/Library/Application Support/Cra/keybindings.json, so you can also edit or back them up by hand.",
      "Like Chrome, web pages get the first chance at shortcuts that are not reserved, so ⌘F in Google Docs still finds in the document.",
    ],
  },
  {
    slug: "default-browser",
    title: "Default browser, Dock and login",
    summary: "Make Cra the browser links open in.",
    steps: [
      "Settings → General → Set Cra as Default, then confirm in the macOS dialog. Type “default browser” in the command bar for the same thing.",
      "Add Cra to Dock and Open Cra at login are in the same place.",
      "Settings → Advanced → Warn before quitting asks before ⌘Q closes every window.",
    ],
  },
  {
    slug: "profiles",
    title: "Profiles and incognito",
    summary: "Keep accounts apart, or browse without leaving a trace.",
    steps: [
      "Settings → Profiles lists your profiles and the spaces that use each. Create Profile… adds one.",
      "Pick a profile for a space in Edit Space. Its tabs get their own cookies, sign-ins and site data, so a Work space and a Personal space can be signed in to different accounts of the same site.",
      "Spaces without a profile of their own share the Default profile. Deleting a profile is only possible once no space uses it.",
      "⇧⌘N opens an incognito window. Its cookies and site data live in memory until the last incognito window closes, and its tabs and history are never saved.",
    ],
  },
  {
    slug: "scripting",
    title: "Scripting with cra://",
    summary: "Drive the app from a shell or another app.",
    steps: [
      "open \"cra://action/newTab\" runs any action id from the shortcuts page.",
      "open \"cra://commandbar?query=github\" opens the command bar with text; add &mode=edit to edit the current URL.",
      "open \"cra://open?url=https://example.com&background=1\" opens a URL, optionally without switching to it. Use &little=1 to open it in a Little Window.",
      "open \"cra://import?source=arc&archive=1&settings=1\" imports without the window.",
      "open \"cra://dismiss\" closes sheets, the command bar and the find bar.",
    ],
  },
  {
    slug: "data",
    title: "Where your data lives",
    summary: "Plain files you can read, back up or delete.",
    steps: [
      "Everything is under ~/Library/Application Support/Cra. Settings → Advanced shows the path.",
      "The sidebar, spaces and archive are JSON files, with timestamped copies kept as a local safety net.",
      "keybindings.json holds your shortcut overrides. favicons holds cached site icons. chromium.log holds the engine log.",
      "The Chromium folder is a standard Chrome-style profile: history, cookies, saved passwords, extensions and cache for the pages you visit.",
      "Deleting the folder resets Cra completely.",
    ],
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    summary: "The usual fixes.",
    steps: [
      "“Apple could not verify Cra is free of malware”: you have a copy from before Cra was notarized (0.1.0 or 0.1.1). Download Cra.dmg again and replace it. To open the old copy anyway, click Done, then System Settings → Privacy & Security → Open Anyway.",
      "A page misbehaves: ⌘⇧R forces a refresh ignoring the cache, and ⌘⌥I opens the same DevTools as Chrome. If a site breaks only in Cra, try it with ad and tracker blocking off in Settings → Privacy.",
      "An extension does not show up: extensions load when Cra starts, so quit and reopen Cra after adding one.",
      "The sidebar looks wrong after an import: quit Cra and restore one of the timestamped JSON copies in Application Support.",
      "Something else: open an issue on GitHub with the chromium.log from Application Support attached.",
    ],
  },
];

export const faq: readonly { q: string; a: string; link?: { label: string; href: string } }[] = [
  { q: "Is Cra free?", a: "Yes. Cra is free and open source under the MIT licence. It is kept going by sponsors, and sponsoring unlocks nothing: every feature is free for everyone.", link: { label: "Support Cra", href: "/support" } },
  { q: "Which Macs does it run on?", a: "macOS 14 Sonoma or later on Apple silicon. Intel builds are on the roadmap; the build script pins arm64 today." },
  { q: "Is this Arc?", a: "No, it is a one-to-one replacement for it: Arc’s sidebar, spaces, Little Arc, split view and default shortcuts, rebuilt natively, with your Arc sidebar imported in one go. Easels, Boosts and Notes are not in yet. Cra is an independent project, not affiliated with The Browser Company." },
  { q: "What renders the pages?", a: "Chromium Embedded Framework, the same engine family as Chrome, with Chrome’s DevTools." },
  { q: "Do Chrome extensions work?", a: "Yes. Install them from the Chrome Web Store, load an unpacked folder, or import them from another Chromium browser." },
  { q: "Do I need an account?", a: "No. Cra has no account and no server. Everything lives on your Mac." },
  { q: "Does Cra collect analytics?", a: "The app collects none and has no telemetry. This website counts visits with a small self-hosted analytics script and sets no cookies; the privacy page lists exactly what it records." },
  { q: "Can I bring my tabs over?", a: "Yes, from Arc, Dia, Chrome, Brave, Edge, Opera, Vivaldi, Helium, Firefox, Zen and Safari, including passwords and sign-ins. Cra offers it on first launch." },
  { q: "Can I keep work and personal accounts apart?", a: "Yes. Give a space its own profile in Edit Space and its cookies, sign-ins and site data stay separate from your other spaces, like Firefox containers. Settings → Profiles lists them.", link: { label: "Profiles and incognito", href: "/help#profiles" } },
  { q: "Which Chromium version am I running?", a: "Settings → Advanced shows it next to About, as does the first line of the Help menu. The security page explains how Chromium fixes reach Cra.", link: { label: "Security", href: "/security" } },
  { q: "How do I update?", a: "You don’t have to: from 0.1.2 on, Cra checks for updates every 8 hours and installs them when you quit, or choose Cra ▸ Check for Updates…. Copies of 0.1.0 and 0.1.1 need one manual update: download Cra.dmg again or rerun the install line." },
];
