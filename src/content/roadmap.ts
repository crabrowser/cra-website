/** Where Cra is going. Statuses are honest; dates are not promised. */

export type RoadmapStatus = "shipped" | "next" | "later" | "not-planned";

export type RoadmapItem = { title: string; body: string; status: RoadmapStatus };

export const roadmapStatuses: Record<RoadmapStatus, { label: string; blurb: string }> = {
  shipped: { label: "Shipped", blurb: "In the current build." },
  next: { label: "Next", blurb: "Coming up next." },
  later: { label: "Later", blurb: "Wanted, not started." },
  "not-planned": { label: "Not planned", blurb: "Asked for, deliberately left out." },
};

export const roadmap: readonly RoadmapItem[] = [
  { status: "shipped", title: "Spaces, pinned tabs, favorites, folders", body: "The sidebar model, with per-space Today lists and colour themes. Drag spaces into order, or hide the space header if you only use one." },
  { status: "shipped", title: "Command bar with learned ranking", body: "Open tabs, archive, history, popular domains, search suggestions and actions in one box." },
  { status: "shipped", title: "Auto-archive and the Library", body: "Closed tabs are kept, searchable, and restorable. ⌘Z brings back the one you just closed." },
  { status: "shipped", title: "Split view", body: "Up to four tabs side by side in one window, horizontal or vertical, kept in the sidebar and pinned like any tab. Drag a sidebar tab onto the page to make one, as in Arc." },
  { status: "shipped", title: "Little Windows", body: "Links from other apps open in a small window outside the sidebar; ⌘O moves the page into a space." },
  { status: "shipped", title: "Peek", body: "Links to other sites from a favorite or pinned tab open in a preview over the page, so the tab you pinned stays put. Shift-click opens any link in one." },
  { status: "shipped", title: "Site Search", body: "Type a site in the command bar and press Tab to search YouTube, GitHub, Wikipedia and more directly." },
  { status: "shipped", title: "Air Traffic Control", body: "Choose where links from other apps open: a space, or a Little Window. Your Arc routes come along when you import." },
  { status: "shipped", title: "Multiple windows and a tab switcher", body: "⌘N opens another window on the space you’re in, and ⌃Tab flips through your recent tabs with a preview of each." },
  { status: "shipped", title: "Picture in Picture", body: "Videos pop out into a floating window, automatically when you leave a playing tab." },
  { status: "shipped", title: "Chrome extensions", body: "From the Chrome Web Store, an unpacked folder, or imported from another Chromium browser. Extensions that pair with a desktop app, like 1Password and Bitwarden, connect to it. Pinned extensions can wear a monochrome or custom icon." },
  { status: "shipped", title: "Video that plays everywhere", body: "Cra builds its own Chromium with the H.264, AAC and HEVC codecs, so video on X, Instagram, Reddit and news sites plays as in Chrome." },
  { status: "shipped", title: "Ad and tracker blocking", body: "A built-in list of more than 22,000 domains, on by default, with first-party requests left alone." },
  { status: "shipped", title: "Import from any browser", body: "Arc, Dia, Chrome, Brave, Edge, Opera, Vivaldi, Helium, Firefox, Zen and Safari, including passwords and sign-ins." },
  { status: "shipped", title: "Notarized builds", body: "Signed with a Developer ID and notarized by Apple, so the download opens like any other app." },
  { status: "shipped", title: "Automatic updates", body: "Cra checks for a new version in the background and installs it when you quit." },
  { status: "shipped", title: "Choose Cra’s icon", body: "Settings ▸ General ▸ App Icon: Segments, Midnight, Mono, Violet, or an image of your own." },
  { status: "shipped", title: "Settings and a shortcut recorder", body: "Every shortcut is rebindable in Settings, with conflicts flagged, and each can let Cra or the website go first. Default browser, Dock and open-at-login in one place." },
  { status: "shipped", title: "Profiles for isolated spaces", body: "Give a space its own profile and its cookies, sign-ins and site data stay apart from your other spaces, like Firefox containers. Work and personal accounts side by side." },
  { status: "shipped", title: "Incognito windows", body: "⇧⌘N opens a window whose cookies, site data and tabs live in memory and are gone when it closes." },
  { status: "shipped", title: "Passkeys with Touch ID", body: "Sign in with passkeys stored on your Mac and unlocked with Touch ID, on your phone, or on a hardware security key." },
  { status: "shipped", title: "GitHub live folders", body: "A folder that fills itself with your open pull requests and review requests, and empties as they close. It uses the GitHub account you’re signed in to in that space." },
  { status: "shipped", title: "Sandbox for web pages", body: "Pages run inside Chromium’s macOS sandbox, as in Chrome, so a page that exploits an engine bug still can’t reach your files." },
  { status: "shipped", title: "HTTPS-only mode", body: "Settings ▸ Privacy ▸ Always use secure connections: every site over HTTPS, with a warning before an insecure one." },
  { status: "shipped", title: "Tab sleeping", body: "Like Arc: tabs you haven’t looked at freeze after 30 minutes and free their memory after 4 hours, then reload when you come back. Background tabs past the five used last pause too, waking 5 seconds a minute. Tabs playing sound, recording, on a call, holding typed text or a live connection, like chat or mail, stay awake." },
  { status: "shipped", title: "Boosts", body: "Arc’s Boosts: restyle any site with your own colours, fonts, CSS and JavaScript, and zap away the parts of a page you never want to see again." },
  { status: "shipped", title: "Easels", body: "Arc’s canvas for collecting pictures, captures, text and drawings, kept in the Library." },
  { status: "shipped", title: "Media in the Library", body: "Your recent screenshots, pictures and videos in the Library, with Arc’s preview. Nothing leaves your Mac." },
  { status: "shipped", title: "Previews", body: "Hover a Gmail or Outlook favorite or pinned tab for your unread mail, a Google, Outlook or Notion calendar for today’s meetings and a link to join the next call, or Linear, Notion, Figma and Confluence for the pages you opened there last." },
  { status: "shipped", title: "uBlock Origin and Manifest V2 extensions", body: "Cra’s own Chromium keeps Manifest V2 extensions working, so uBlock Origin runs as it did in Arc." },
  { status: "shipped", title: "AppleScript", body: "Arc’s scripting dictionary, so scripts and Shortcuts written for Arc work with Cra. Running JavaScript in pages is off until you allow it." },
  { status: "shipped", title: "Tidy Tabs", body: "Arc Max’s Tidy button, Tidy Tab Titles and Tidy Downloads, on your Mac’s own Apple Intelligence: once Today holds six tabs, one click sorts them under named groups. Nothing is sent anywhere, and the features stay hidden when Apple Intelligence is off." },
  { status: "shipped", title: "Ask on Page", body: "Arc Max’s Ask on Page: ⌘F finds on the page or answers a question about it, on your Mac’s own Apple Intelligence. Nothing leaves your Mac." },
  { status: "shipped", title: "Instant Links", body: "Arc Max’s Shift-Return in ⌘T: the top results for a search open as tabs, a split or a folder, planned on your Mac’s own Apple Intelligence. Only the searches go to the search engine; off until you turn it on in Settings ▸ Max." },
  { status: "shipped", title: "Cra MCP server", body: "A local MCP server so the agents you already run, like Claude Code or Cursor, can read and drive your open tabs and signed-in sessions instead of starting a blank headless browser. Off until you turn it on in Settings ▸ Advanced, reachable only from your Mac, each agent asks once, and Cra still has no AI of its own." },
  { status: "shipped", title: "Homebrew", body: "brew install --cask victorkildahl/tap/cra installs Cra on Apple silicon or Intel, and Cra keeps itself up to date after that." },
  { status: "shipped", title: "Intel builds", body: "A ready-made download for Intel Macs, with Cra’s own Chromium and automatic updates, next to the Apple silicon one." },
  { status: "next", title: "Passkeys in iCloud Keychain", body: "Use the passkeys you already keep in iCloud Keychain. Waiting on Apple, which grants that permission to each browser." },
  { status: "shipped", title: "Fingerprinting protection", body: "A switch in Settings ▸ Privacy: sites that tell browsers apart by reading back drawings, 3D graphics or sound get faint noise, different for each site and each launch." },
  { status: "shipped", title: "Sync between Macs", body: "Spaces, pinned tabs, favorites, settings and shortcuts kept in step across your Macs through iCloud or a folder you pick. Logins, cookies and history stay on each Mac." },
  { status: "not-planned", title: "Windows or Linux", body: "Cra is AppKit and SwiftUI around CEF. A port would be a different app." },
  { status: "not-planned", title: "Built-in AI assistant", body: "Cra stays a browser. Use the sites you already use." },
  { status: "not-planned", title: "Notes", body: "Arc stopped making new notes; Easels hold text, pictures and drawings instead." },
  { status: "shipped", title: "Opt-in usage stats and crash reports", body: "Off until you turn them on, in setup or Settings → Privacy. Anonymous daily stats and crash reports, never the sites you visit, so crashes and slow spots get fixed sooner." },
];
