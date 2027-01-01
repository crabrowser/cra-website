/** Where Cra is going. Statuses are honest; dates are not promised. */

export type RoadmapStatus = "shipped" | "next" | "later" | "not-planned";

/** The part of Cra an item belongs to, so /roadmap can group what has shipped. */
export type RoadmapArea = "sidebar" | "links" | "max" | "engine" | "privacy" | "devices" | "install" | "yours";

export type RoadmapItem = { title: string; body: string; status: RoadmapStatus; area?: RoadmapArea };

/** The groups /roadmap shows shipped items in, in this order. */
export const roadmapAreas: readonly { id: RoadmapArea; title: string }[] = [
  { id: "sidebar", title: "Sidebar and tabs" },
  { id: "links", title: "Links and pages" },
  { id: "privacy", title: "Privacy and security" },
  { id: "devices", title: "Your Macs and iPhone" },
  { id: "max", title: "Boosts, Easels and Arc Max" },
  { id: "engine", title: "Engine and extensions" },
  { id: "install", title: "Install, import and update" },
  { id: "yours", title: "Make it yours" },
];

export const roadmapStatuses: Record<RoadmapStatus, { label: string; blurb: string }> = {
  shipped: { label: "Shipped", blurb: "In the current build." },
  next: { label: "Next", blurb: "Coming up next." },
  later: { label: "Later", blurb: "Wanted, not started." },
  "not-planned": { label: "Not planned", blurb: "Asked for, deliberately left out." },
};

export const roadmap: readonly RoadmapItem[] = [
  { status: "shipped", area: "devices", title: "Cra for iPhone", body: "Free on the App Store since 23 November 2026, for iPhone and iPad: the search sheet, Browse for Me and Summarize on the phone’s own Apple Intelligence, ads and trackers blocked, and your Mac’s spaces from iCloud. New builds reach the TestFlight beta first." },
  { status: "shipped", area: "sidebar", title: "Spaces, pinned tabs, favorites, folders", body: "The sidebar model, with per-space Today lists and colour themes. Drag spaces into order, turn a folder into a space, or hide the space header if you only use one." },
  { status: "shipped", area: "sidebar", title: "Command bar with learned ranking", body: "Open tabs, archive, history, popular domains, search suggestions and actions in one box." },
  { status: "shipped", area: "sidebar", title: "Auto-archive and the Library", body: "Closed tabs are kept, searchable, and restorable. ⌘Z brings back the one you just closed." },
  { status: "shipped", area: "sidebar", title: "Split view", body: "Up to four tabs side by side in one window, horizontal or vertical, kept in the sidebar and pinned like any tab. Drag a sidebar tab onto the page to make one, as in Arc." },
  { status: "shipped", area: "links", title: "Little Windows", body: "Links from other apps open in a small window outside the sidebar; ⌘O moves the page into a space." },
  { status: "shipped", area: "links", title: "Peek", body: "Links to other sites from a favorite or pinned tab open in a preview over the page, so the tab you pinned stays put. Shift-click opens any link in one." },
  { status: "shipped", area: "links", title: "History on a held swipe", body: "Hold the two-finger swipe back or forward and the tab’s history opens. Slide to a page and let go to open it." },
  { status: "shipped", area: "links", title: "Site Search", body: "Type a site in the command bar and press Tab to search YouTube, GitHub, Wikipedia and more directly." },
  { status: "shipped", area: "links", title: "Air Traffic Control", body: "Choose where links from other apps open: a space, or a Little Window. Your Arc routes come along when you import." },
  { status: "shipped", area: "sidebar", title: "Multiple windows and a tab switcher", body: "⌘N opens another window on the space you’re in, and ⌃Tab flips through your recent tabs in every Space with a preview of each, as in Arc." },
  { status: "shipped", area: "links", title: "Picture in Picture", body: "Videos pop out into a floating window, automatically when you leave a playing tab." },
  { status: "shipped", area: "engine", title: "Chrome extensions", body: "From the Chrome Web Store, an unpacked folder, or imported from another Chromium browser with their settings. Extensions that pair with a desktop app, like 1Password and Bitwarden, connect to it. Pinned extensions can wear a monochrome or custom icon, and a Web Store extension can be shared with every profile." },
  { status: "shipped", area: "engine", title: "Chrome’s own engine", body: "Cra runs on Chrome’s own framework, at the version Chrome ships, with a thin layer of Cra’s code. Chrome’s security fixes reach Cra without waiting for anyone else, and a daily check opens a public issue when Chrome is ahead." },
  { status: "shipped", area: "engine", title: "Video that plays everywhere", body: "Cra builds its own Chromium with the H.264, AAC and HEVC codecs, so video on X, Instagram, Reddit and news sites plays as in Chrome." },
  { status: "shipped", area: "privacy", title: "Ad and tracker blocking", body: "One switch in Settings ▸ Privacy, on by default: Standard blocks well-known ad and tracker servers, Strict adds EasyList and EasyPrivacy. Ad Blocking in the site menu pauses it on one site." },
  { status: "shipped", area: "install", title: "Import from any browser", body: "Arc, Phi, Crest, Chrome, Brave, Edge, Opera, Vivaldi, Helium, Firefox, Zen and Safari, including passwords, sign-ins and your whole history, or a bookmarks file from any of them." },
  { status: "shipped", area: "install", title: "Notarized builds", body: "Signed with a Developer ID and notarized by Apple, so the download opens like any other app." },
  { status: "shipped", area: "install", title: "Automatic updates", body: "Cra checks for a new version in the background and installs it when you quit." },
  { status: "shipped", area: "yours", title: "Choose Cra’s icon", body: "Settings ▸ Icon builds the icon from a mark and a background: four marks on nine backgrounds, Auto among them, with Original drawn as a layered Icon Composer icon, or an image of your own. The Dock shows it." },
  { status: "shipped", area: "yours", title: "A glass sidebar", body: "Settings ▸ General ▸ Sidebar ▸ Translucent sidebar turns any theme to glass over the desktop and the page. Edge-to-edge pages can keep their rounded corners." },
  { status: "shipped", area: "yours", title: "Settings and a shortcut recorder", body: "Every shortcut is rebindable in Settings, with conflicts flagged, and each can let Cra or the website go first. Default browser, Dock and open-at-login in one place." },
  { status: "shipped", area: "privacy", title: "Profiles for isolated spaces", body: "Give a space its own profile and its cookies, sign-ins and site data stay apart from your other spaces, like Firefox containers. Work and personal accounts side by side." },
  { status: "shipped", area: "privacy", title: "Incognito windows", body: "⇧⌘N opens a window whose cookies, site data and tabs live in memory and are gone when it closes." },
  { status: "shipped", area: "privacy", title: "Passkeys with Touch ID", body: "Sign in with passkeys stored on your Mac and unlocked with Touch ID, on your phone, or on a hardware security key." },
  { status: "shipped", area: "sidebar", title: "Live folders", body: "A folder that fills itself with your open pull requests and review requests from GitHub, GitHub Enterprise, GitLab or Azure DevOps, and empties as they close, or with an RSS or Atom feed’s newest posts. It uses the account you’re signed in to in that space." },
  { status: "shipped", area: "privacy", title: "Sandbox for web pages", body: "Pages run inside Chromium’s macOS sandbox, as in Chrome, so a page that exploits an engine bug still can’t reach your files." },
  { status: "shipped", area: "privacy", title: "HTTPS-only mode", body: "Settings ▸ Privacy ▸ Always use secure connections: every site over HTTPS, with a warning before an insecure one." },
  { status: "shipped", area: "sidebar", title: "Tab sleeping", body: "Like Arc: tabs you haven’t looked at freeze after 30 minutes and free their memory after 4 hours, then reload when you come back. Background tabs past the five used last pause too, waking 5 seconds a minute. Tabs playing sound, recording, on a call, holding typed text or a live connection, like chat or mail, stay awake." },
  { status: "shipped", area: "max", title: "Boosts", body: "Arc’s Boosts: restyle any site with your own colours, fonts, CSS and JavaScript, and zap away the parts of a page you never want to see again." },
  { status: "shipped", area: "max", title: "Easels", body: "Arc’s canvas for collecting pictures, captures, text and drawings, kept in the Library." },
  { status: "shipped", area: "max", title: "Media in the Library", body: "Your recent screenshots, pictures and videos in the Library, with Arc’s preview. Nothing leaves your Mac." },
  { status: "shipped", area: "links", title: "Previews", body: "Hover a Gmail or Outlook favorite or pinned tab for your unread mail, a Google, Outlook or Notion calendar for today’s meetings and a link to join the next call, or Linear, Notion, Figma and Confluence for the pages you opened there last." },
  { status: "shipped", area: "links", title: "Websites as apps", body: "File ▸ Install Page as App… gives a website its own window, Dock icon and ⌘-Tab entry, and Settings ▸ Links ▸ Apps… lists the apps you installed." },
  { status: "shipped", area: "engine", title: "uBlock Origin and Manifest V2 extensions", body: "Cra’s own Chromium keeps Manifest V2 extensions working, so uBlock Origin runs as it did in Arc." },
  { status: "shipped", area: "engine", title: "AppleScript", body: "Arc’s scripting dictionary, so scripts and Shortcuts written for Arc work with Cra. Running JavaScript in pages is off until you allow it." },
  { status: "shipped", area: "max", title: "Tidy Tabs", body: "Arc Max’s Tidy button, Tidy Tab Titles and Tidy Downloads, on your Mac’s own Apple Intelligence: once Today holds six tabs, one click sorts them under named groups, or Cra does it by itself for new tabs, if you turn that on. Nothing is sent anywhere, and the features stay hidden when Apple Intelligence is off." },
  { status: "shipped", area: "max", title: "Ask on Page", body: "Arc Max’s Ask on Page: ⌘F finds on the page or answers a question about it, on your Mac’s own Apple Intelligence. Nothing leaves your Mac." },
  { status: "shipped", area: "max", title: "Instant Links", body: "Arc Max’s Shift-Return in ⌘T: the top results for a search open as tabs, a split or a folder, planned on your Mac’s own Apple Intelligence. Only the searches go to the search engine; off until you turn it on in Settings ▸ Max." },
  { status: "shipped", area: "engine", title: "Cra MCP server", body: "A local MCP server so the agents you already run, like Claude Code or Cursor, can read and drive your open tabs and signed-in sessions instead of starting a blank headless browser. Off until you turn it on in Settings ▸ AI ▸ Agents, reachable only from your Mac, each agent asks once, and Cra still has no AI of its own." },
  { status: "shipped", area: "install", title: "Homebrew", body: "brew install --cask cra installs Cra on Apple silicon or Intel, and Cra keeps itself up to date after that." },
  { status: "shipped", area: "install", title: "Intel builds", body: "A ready-made download for Intel Macs, with Cra’s own Chromium and automatic updates, next to the Apple silicon one." },
  { status: "shipped", area: "install", title: "Stable and New update channels", body: "Settings ▸ System ▸ About ▸ Update channel: New gets each version the day it comes out, Stable once it has held up. Stable can always be downloaded to go back." },
  { status: "shipped", area: "yours", title: "Sidebar on the right", body: "Settings ▸ General ▸ Sidebar on the right puts the sidebar on the window’s right side. Not in Arc." },
  { status: "shipped", area: "privacy", title: "Your own block lists", body: "Settings ▸ Privacy ▸ Block lists ▸ Advanced… has every list one by one: a catalog of 45, a list from an address or a file, and your own rules in Adblock Plus syntax, element hiding included. On the iPhone too. Not in Arc." },
  { status: "shipped", area: "devices", title: "Handoff to your iPhone", body: "The page in front of you is offered to your iPhone, as Safari’s is, and never an incognito window’s. macOS’s own Handoff switch turns it off." },
  { status: "shipped", area: "privacy", title: "Passkeys in iCloud Keychain", body: "Use the passkeys you already keep in iCloud Keychain, the Passwords app, 1Password and other passkey apps, through macOS’s own sheet. Apple granted Cra the permission browsers need for it in December." },
  { status: "shipped", area: "yours", title: "Cra in your language", body: "Cra’s menus, settings and dialogs in French, Japanese, Ukrainian, Turkish, Russian, Simplified Chinese and Traditional Chinese, translated by the people who use it. More languages join as they’re translated." },
  { status: "shipped", area: "links", title: "Translate selected text", body: "Select text in a page, right-click and choose Translate. The translation is made on your Mac with Apple’s own languages. Not in Arc." },
  { status: "shipped", area: "privacy", title: "uBlock Origin as your ad blocker", body: "Settings ▸ Privacy can hand ad blocking to uBlock Origin, kept up to date from its own releases." },
  { status: "later", area: "devices", title: "Cra for Windows and Linux", body: "Cra on Windows and Linux too. Today’s app is AppKit and SwiftUI around Chrome’s Mac framework, so this likely means rewriting Cra in Rust, which should also make it use less memory." },
  { status: "shipped", area: "privacy", title: "Fingerprinting protection", body: "A switch in Settings ▸ Privacy: sites that tell browsers apart by reading back drawings, 3D graphics or sound get faint noise, different for each site and each launch." },
  { status: "shipped", area: "devices", title: "Sync between Macs", body: "Spaces, pinned tabs, favorites, easels, settings and shortcuts kept in step across your Macs through iCloud or a folder you pick, with both Macs’ changes merged. Logins, cookies and history stay on each Mac." },
  { status: "not-planned", title: "Built-in AI assistant", body: "Cra stays a browser. Use the sites you already use." },
  { status: "not-planned", title: "Notes", body: "Arc stopped making new notes; Easels hold text, pictures and drawings instead." },
  { status: "shipped", area: "privacy", title: "Opt-in usage stats and crash reports", body: "Off until you turn them on, in setup or Settings → Privacy. Anonymous daily stats and crash reports, never the sites you visit, so crashes and slow spots get fixed sooner." },
  { status: "shipped", area: "privacy", title: "One switch for everything Cra sends", body: "Settings → Privacy → Send anonymous data to Cra. Off, Cra sends nothing about itself: no user count, no usage stats, no crash reports (Discussion #1282)." },
];
