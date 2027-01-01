/** Help centre: short guides and answers. Facts come from the app's source and README. */

/** A step is a sentence or two; a few carry a list under a lead-in. `code` marks commands, paths and file names. */
export type HelpStep = string | { readonly text: string; readonly items: readonly string[] };

/** The bands /help groups its guides into, in page order. */
export const helpGroups = [
  { id: "guides-start", title: "Get set up" },
  { id: "guides-tabs", title: "Tabs and spaces" },
  { id: "guides-pages", title: "Pages and windows" },
  { id: "guides-settings", title: "Settings, files and fixes" },
] as const;

export type HelpGroup = (typeof helpGroups)[number]["id"];

/** The picture /help draws beside a guide (src/app/help/page.tsx); guides without one get a card. */
export type HelpArt =
  | "dmg"
  | "iphone"
  | "import"
  | "defaultBrowser"
  | "spaces"
  | "pinned"
  | "commandBar"
  | "archive"
  | "profiles"
  | "split"
  | "little"
  | "pip"
  | "extensions"
  | "engines"
  | "blocker"
  | "terminal"
  | "dataFolder";

export type Guide = {
  /** The guide's id on /help. The Mac app links crabrowser.app/help/<slug>, so a slug never changes. */
  slug: string;
  title: string;
  summary: string;
  steps: readonly HelpStep[];
  group: HelpGroup;
  /** A Lucide icon name, mapped in src/components/site/help-kit.tsx. */
  icon: string;
  art?: HelpArt;
  links?: readonly { label: string; href: string }[];
};

/** A step as one plain sentence, for JSON-LD and search. */
export function stepText(step: HelpStep): string {
  return typeof step === "string" ? step : `${step.text} ${step.items.join(" ")}`;
}

/** Text without the `code` marks. */
export const plain = (text: string) => text.replaceAll("`", "");

export const guides: readonly Guide[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary: "Install Cra, bring your browser over and make it your default.",
    group: "guides-start",
    icon: "download",
    art: "dmg",
    links: [{ label: "Download Cra", href: "/download" }],
    steps: [
      "Download Cra, open the file and drag Cra to Applications. Cra is signed and notarized by Apple, so it opens like any other app.",
      "Prefer Terminal? `curl -fsSL https://raw.githubusercontent.com/crabrowser/cra/main/scripts/install.sh | bash` puts the latest Cra in Applications and opens it.",
      "Use Homebrew? `brew install --cask cra` installs the latest Cra on Apple silicon or Intel. Cra keeps itself up to date after that, the same as a DMG install.",
      "The first launch walks you through setting Cra as your default browser, turning on ad and tracker blocking, and importing from the browser you use now. Every step can be skipped.",
      "Press ⌘T and type where you want to go. Press ⌘, for Settings: search engine, auto-archive, Picture in Picture, Little Windows, extensions and shortcuts.",
    ],
  },
  {
    slug: "iphone",
    title: "Cra for iPhone",
    summary: "Install the iPhone app and bring your Mac’s spaces along.",
    group: "guides-start",
    icon: "smartphone",
    art: "iphone",
    links: [{ label: "Cra for iPhone", href: "/iphone" }],
    steps: [
      "Get Cra for iPhone free on the App Store. It needs iOS 17 or later and runs on iPad too.",
      "Tap the bar at the bottom and type where you want to go. Ads and trackers are blocked from the first page.",
      "Browse for Me and Summarize run on your iPhone’s own Apple Intelligence (iOS 26). On a phone without it, they stay hidden.",
      "App Settings ▸ Sync with Cra for Mac shows the spaces your Mac syncs through iCloud. Turn on Sync with iCloud in Cra’s Settings on the Mac first.",
      "Downloads go to Files ▸ On My iPhone ▸ Cra. Clear Browsing Data in App Settings empties the archive and the site data.",
      "Want fixes before they reach the App Store? Join the beta on TestFlight from crabrowser.app/iphone.",
    ],
  },
  {
    slug: "spaces",
    title: "Spaces",
    summary: "One sidebar per project, each with its own colour.",
    group: "guides-tabs",
    icon: "layers",
    art: "spaces",
    steps: [
      "Create a space from the + at the bottom of the sidebar or by typing “space” in the command bar.",
      "Each space has its own favorites, pinned tabs and Today list.",
      "Switch with ⌃1 to ⌃9, ⌘⌥← and ⌘⌥→, or by clicking the emoji in the dock at the bottom.",
      "Edit a space’s name, colours and emoji from the command bar (“edit space”). One or two colours blend into the gradient; intensity and grain are adjustable, and a press on the grain dial’s centre picks Arc’s sand or denim.",
    ],
  },
  {
    slug: "tabs",
    title: "Pinned tabs, Today, favorites and folders",
    summary: "Where a tab lives says how long it stays.",
    group: "guides-tabs",
    icon: "pin",
    art: "pinned",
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
    group: "guides-tabs",
    icon: "search",
    art: "commandBar",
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
    group: "guides-pages",
    icon: "columns",
    art: "split",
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
    group: "guides-pages",
    icon: "appWindow",
    art: "little",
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
    group: "guides-pages",
    icon: "pip",
    art: "pip",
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
    group: "guides-pages",
    icon: "puzzle",
    art: "extensions",
    steps: [
      "Open the Chrome Web Store from the extensions menu (the puzzle piece in the toolbar) and press Add to Cra on the extension’s page, as you would Add to Chrome.",
      "To use an extension you built or downloaded, choose Settings → Extensions → Add Unpacked Extension and pick the folder that holds `manifest.json`.",
      "Manifest V2 extensions work in Cra. uBlock Origin is no longer in the Chrome Web Store: choose it next to Ad blocker in Settings → Privacy and press Install…. Cra gets it from uBlock Origin’s own releases and keeps it up to date.",
      "Extensions you have in Chrome, Brave, Edge or another Chromium browser can come along when you import.",
      "Run an extension from the menu, or pin it so its icon sits in the toolbar. Removing one is in Settings → Extensions. Extensions load when Cra starts.",
      "An extension that opens a side panel, such as MetaMask, shows it beside the page. Drag its edge to resize it; its ✕ or the extension’s button closes it.",
    ],
  },
  {
    slug: "1password",
    title: "1Password",
    summary: "Connect the extension to the 1Password app once, and it unlocks with Touch ID.",
    group: "guides-pages",
    icon: "key",
    links: [{ label: "Spotify, Netflix and other protected media", href: "#protected-media" }],
    steps: [
      "Install 1Password for Mac, then the 1Password extension from the Chrome Web Store (the puzzle piece in the toolbar opens it).",
      "1Password connects its extension to the app only in browsers on its own list, and Cra isn’t on that list yet. Until you add Cra, the extension asks you to sign in to it separately and can’t unlock with the app.",
      "To add Cra: open and unlock 1Password, choose Settings → Browser → Add Browser, and pick Cra in your Applications folder. Cra has to be in Applications for 1Password to accept it.",
      "From then on the extension unlocks when the app does, Touch ID included, and your accounts appear in it without signing in again.",
      "If the extension still asks you to sign in, check that Cra is listed under Settings → Browser in 1Password, then quit and reopen Cra.",
      "Pages that play in Safari’s engine (see Spotify, Netflix and other protected media) don’t run extensions, so 1Password doesn’t fill there.",
    ],
  },
  {
    slug: "protected-media",
    title: "Spotify, Netflix and other protected media",
    summary: "Why some services play in Safari’s engine inside Cra.",
    group: "guides-pages",
    icon: "tv",
    art: "engines",
    steps: [
      "Spotify, Netflix, Disney+, Prime Video, Max, Hulu, Apple TV, Apple Music and other services protect their media with DRM. Their licence servers refuse Chromium browsers that lack Google’s Verified Media Path certificate, which is paid and which Cra doesn’t have, so in Cra’s Chromium they skip tracks or show errors such as Disney+’s error 83.",
      "So their players open in Safari’s engine (WebKit) inside Cra, where Apple’s FairPlay plays them. The page sits in your tab, split view, Little Window and Picture in Picture like any other. Everything else stays in Chromium.",
      "The first time a service plays, a note says so; Why? opens the Site Control Center, which shows a Protected Media card for the page.",
      {
        text: "What’s different on those pages:",
        items: [
          "You sign in to a listed service once more, because Safari’s engine keeps its own cookies (one store per profile). A site Cra moves there, or one you switch, takes its cookies along and stays signed in.",
          "Chrome extensions, including password managers’ autofill, don’t run there.",
          "Develop → Developer Tools opens Web Inspector.",
          "A video goes full screen the way it does in Safari.",
        ],
      },
      "Another site that asks for DRM gets a Safari’s Engine switch in its Site Control Center. Turn it on and the site plays in Safari’s engine from then on; turn it off on a listed service to take it back to Chromium.",
      "Since Cra 0.1.56, a site whose protected video Chromium can’t play (its Widevine licence refused or never answered) moves to Safari’s engine by itself and reopens there signed in. Turn its Safari’s Engine switch off and it stays in Chromium; sites you set yourself, incognito windows and mixed pages are never moved.",
      "Nothing about this leaves your Mac: FairPlay comes with macOS, and Cra sends nothing to anyone to make it work.",
    ],
  },
  {
    slug: "archive",
    title: "Archive, history and downloads",
    summary: "Closed is not gone.",
    group: "guides-tabs",
    icon: "archive",
    art: "archive",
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
    group: "guides-start",
    icon: "import",
    art: "import",
    links: [{ label: "Moving from Arc", href: "/move-from-arc" }],
    steps: [
      "Cra offers to import on first launch. Later, choose Import in the Cra menu, or Import… under Your data on Settings’ first tab.",
      "From Arc, Cra brings your spaces, pinned tabs, folders, favorites, archive, history and Boosts, with sign-ins, passwords and extensions. Arc doesn’t need to open, or even to be installed, as long as its data is still on your Mac. Spaces with the same name merge and tabs you already have are skipped, so it is safe to run again.",
      "From Phi, Cra brings your spaces, pinned pages, folders and favorites, with sign-ins, passwords and extensions. Phi’s open tabs stay in Phi.",
      "From Crest, Cra brings your spaces, favorites, pinned tabs, folders, open tabs and archive, with sign-ins, passwords and extensions.",
      "From Chrome, Brave, Edge, Opera, Vivaldi, Helium, Aside and Chromium, each profile becomes a space with its bookmarks bar pinned and its last open tabs in Today. Passwords, sign-ins and extensions can come too; macOS asks once to unlock that browser’s saved data.",
      "From Firefox and Zen, Cra brings bookmarks, open tabs and history, and Zen’s spaces, Essentials and pinned tabs. For passwords, export them from Firefox (Settings → Passwords → ⋯ → Export Passwords) and drop the file in.",
      "Safari keeps its data locked away, so export it first (File → Export Browsing Data to File in Safari) and drop the file in. Bookmarks and passwords come along.",
      "From any browser’s exported bookmarks (.html), choose Bookmarks at the end of the import list and pick or drop the file. They arrive as one Bookmarks space, the bookmarks bar first.",
      "Everything is read on your Mac and written into Cra’s own files. Nothing is uploaded.",
    ],
  },
  {
    slug: "privacy",
    title: "Ad and tracker blocking",
    summary: "On by default, with nothing to configure.",
    group: "guides-settings",
    icon: "shield",
    art: "blocker",
    links: [{ label: "Privacy", href: "/privacy" }],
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
    group: "guides-settings",
    icon: "keyboard",
    links: [{ label: "Every shortcut", href: "/shortcuts" }],
    steps: [
      "Cra ships with Arc’s defaults. The full list is on the shortcuts page.",
      "Open Settings → Shortcuts, click a shortcut and press the new keys. Esc cancels, ⌫ removes it, and conflicts are flagged.",
      "Overrides are saved in `~/Library/Application Support/Cra/keybindings.json`, so you can also edit or back them up by hand.",
      "Like Chrome, web pages get the first chance at shortcuts that are not reserved, so ⌘F in Google Docs still finds in the document.",
    ],
  },
  {
    slug: "default-browser",
    title: "Default browser, Dock and login",
    summary: "Make Cra the browser links open in.",
    group: "guides-start",
    icon: "compass",
    art: "defaultBrowser",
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
    group: "guides-tabs",
    icon: "users",
    art: "profiles",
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
    group: "guides-settings",
    icon: "terminal",
    art: "terminal",
    links: [{ label: "Action ids", href: "/shortcuts" }],
    steps: [
      "`open \"cra://action/newTab\"` runs any action id from the shortcuts page.",
      "`open \"cra://commandbar?query=github\"` opens the command bar with text; add `&mode=edit` to edit the current URL.",
      "`open \"cra://open?url=https://example.com&background=1\"` opens a URL, optionally without switching to it. Use `&little=1` to open it in a Little Window.",
      "`open \"cra://import?source=arc&archive=1&settings=1\"` imports without the window.",
      "`open \"cra://dismiss\"` closes sheets, the command bar and the find bar.",
    ],
  },
  {
    slug: "data",
    title: "Where your data lives",
    summary: "Plain files you can read, back up or delete.",
    group: "guides-settings",
    icon: "folder",
    art: "dataFolder",
    steps: [
      "Everything is under `~/Library/Application Support/Cra`. Settings → Advanced shows the path.",
      "The sidebar, spaces and archive are JSON files, with timestamped copies kept as a local safety net.",
      "`keybindings.json` holds your shortcut overrides. `favicons` holds cached site icons. `chromium.log` holds the engine log.",
      "The Chromium folder is a standard Chrome-style profile: history, cookies, saved passwords, extensions and cache for the pages you visit.",
      "Deleting the folder resets Cra completely.",
    ],
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting",
    summary: "The usual fixes.",
    group: "guides-settings",
    icon: "wrench",
    steps: [
      "“Apple could not verify Cra is free of malware”: you have a copy from before Cra was notarized (0.1.0 or 0.1.1). Download Cra.dmg again and replace it. To open the old copy anyway, click Done, then System Settings → Privacy & Security → Open Anyway.",
      "A page misbehaves: ⌘⇧R forces a refresh ignoring the cache, and ⌘⌥I opens the same DevTools as Chrome. If a site breaks only in Cra, try it with ad and tracker blocking off in Settings → Privacy.",
      "An extension does not show up: extensions load when Cra starts, so quit and reopen Cra after adding one.",
      "The sidebar looks wrong after an import: quit Cra and restore one of the timestamped JSON copies in Application Support.",
      "Something else: open an issue on GitHub with the `chromium.log` from Application Support attached.",
    ],
  },
];

export const faq: readonly { q: string; a: string; link?: { label: string; href: string } }[] = [
  { q: "Is Cra free?", a: "Yes. Cra is free and open source under the MIT licence. It is kept going by sponsors, and sponsoring unlocks nothing: every feature is free for everyone.", link: { label: "Support Cra", href: "/support" } },
  { q: "Which Macs does it run on?", a: "macOS 14 Sonoma or later, on Apple silicon or Intel. On an Intel Mac, use “Download Cra for Intel” on the home page or the download page, or the install command, which picks the right build. The Download button picks it too in Chrome and Edge, but Safari and Firefox don’t say which chip a Mac has. Updates follow the same build." },
  { q: "Is this Arc?", a: "No, it is a one-to-one replacement for it: Arc’s sidebar, spaces, Little Arc, split view, Boosts, Easels and default shortcuts, rebuilt natively, with your Arc sidebar imported in one go. Notes, which Arc had stopped making, are not in. Cra is an independent project, not affiliated with The Browser Company." },
  { q: "What renders the pages?", a: "Chromium, Chrome’s own engine at the version Chrome ships, with Chrome’s DevTools." },
  { q: "Do Chrome extensions work?", a: "Yes. Install them from the Chrome Web Store, load an unpacked folder, or import them from another Chromium browser." },
  { q: "Do I need an account?", a: "No. Cra has no account. Everything lives on your Mac." },
  { q: "Does Cra collect analytics?", a: "Only a count of users, unless you turn on more. Once a day Cra sends a random ID with its version and chip, so its users can be counted, and nothing else. Cra can also share anonymous usage stats and crash reports to help improve it; both are off until you choose to share, and neither ever includes the sites you visit. Turn off Settings → Privacy → Send anonymous data to Cra and Cra sends none of it. This website counts visits with a small self-hosted analytics script and sets no cookies; the privacy page lists exactly what each records." },
  { q: "Can I bring my tabs over?", a: "Yes, from Arc, Phi, Crest, Chrome, Brave, Edge, Opera, Vivaldi, Helium, Firefox, Zen and Safari, including passwords and sign-ins. Cra offers it on first launch." },
  { q: "Can I keep work and personal accounts apart?", a: "Yes. Give a space its own profile in Edit Space and its cookies, sign-ins and site data stay separate from your other spaces, like Firefox containers. Settings → Profiles lists them.", link: { label: "Profiles and incognito", href: "/help#profiles" } },
  { q: "Which Chromium version am I running?", a: "Settings → Advanced shows it next to About, as does the first line of the Help menu. The security page explains how Chromium fixes reach Cra.", link: { label: "Security", href: "/security" } },
  { q: "How do I update?", a: "You don’t have to: from 0.1.2 on, Cra checks for updates every 8 hours and installs them when you quit, or choose Cra ▸ Check for Updates…. Copies of 0.1.0 and 0.1.1 need one manual update: download Cra.dmg again or rerun the install line." },
];

/** A question's id on /help, so a search result can link straight to it. */
export const faqId = (q: string) =>
  `faq-${q
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
