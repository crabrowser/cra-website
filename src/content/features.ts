import { releases, type ReleaseMedia } from "@/content/releases";

/**
 * The feature wall on /features: everything Cra does, for people who never
 * found half of Arc. Clips and stills come from the release notes, so every
 * picture is the real app; `src` names the file and the rest of the media
 * (size, poster, alt) is looked up in releases.ts.
 */

export const categories = [
  { id: "spaces", label: "Spaces & sidebar" },
  { id: "command", label: "Command bar" },
  { id: "tabs", label: "Tabs & folders" },
  { id: "windows", label: "Windows & media" },
  { id: "look", label: "Look & feel" },
  { id: "tools", label: "Tools & privacy" },
] as const;

export type CategoryId = (typeof categories)[number]["id"
];

type Entry = {
  /** Anchor for /features#<id>, which opens the feature. */
  id: string;
  title: string;
  /** One line on the tile. */
  line: string;
  /** The longer explanation in the opened feature. */
  body: string;
  category: CategoryId;
  /** Chords that trigger it, e.g. [["⌘", "T"]]. */
  keys?: readonly (readonly string[])[];
  /** Things most Arc users never found. */
  gem?: boolean;
  /** Arc has no such feature. */
  craOnly?: boolean;
  /** A clip or still from public/releases/; without one the tile shows its keys. */
  src?: string;
  /** A clip recorded for this page alone, in public/features/ (with <name>.jpg and <name>-tile.jpg). */
  clip?: { name: string; alt: string; width: number; height: number; density?: number };
};

export type Feature = Omit<Entry, "src"> & {
  media?: ReleaseMedia;
  since?: string;
  /** A frame from the middle of the clip, so the wall shows the feature at work. */
  tilePoster?: string;
};

const entries: readonly Entry[] = [
  // Spaces & sidebar
  {
    id: "spaces",
    title: "Spaces",
    line: "A space for work, one for home, each with its own pinned tabs, colour and icon.",
    body: "Every space has its own pinned tabs, a Today list for the tabs you open along the way, a colour theme and an emoji. Swipe two fingers across the sidebar, or press ⌃1 to ⌃9, to move between them.",
    category: "spaces",
    keys: [["⌃", "1–9"]],
    src: "/releases/0.1.0/spaces.mp4",
  },
  {
    id: "shift-wheel",
    title: "Shift + wheel switches spaces",
    line: "No trackpad? Hold Shift and flick the mouse wheel over the sidebar.",
    body: "Hold Shift and turn a mouse wheel over the sidebar, or tilt the wheel sideways, to move to the next or previous space, with Arc’s timing: one slow notch does nothing, a flick switches. Before your first space the Library slides in.",
    category: "spaces",
    gem: true,
    src: "/releases/0.1.27/wheel-spaces.mp4",
  },
  {
    id: "favorites-per-space",
    title: "Favorites for each space",
    line: "The grid at the top can be different in every space.",
    body: "Work and personal can each have their own favorites. Favorites show four across while there is room and drop to two, then one, as the sidebar gets narrower, the way Arc lays them out.",
    category: "spaces",
    src: "/releases/0.1.9/favorites-per-space.mp4",
  },
  {
    id: "shared-favorites",
    title: "Favorites shared by a profile",
    line: "One favorites list for every space on the same profile, like Arc.",
    body: "Turn on Settings ▸ Tabs ▸ Spaces ▸ Share Favorites across Spaces with the same profile and every space on a profile shows that profile’s favorites, the way Arc keeps them. Move to ▸ Profile on a favorite sends it to another profile’s list. A space with no favorites shows a card to drag the first one onto.",
    category: "spaces",
    src: "/releases/0.1.29/drag-to-favorites.mp4",
  },
  {
    id: "space-menu",
    title: "The space menu",
    line: "Hover a space’s name for ••• : icon, name, theme, profile, folders.",
    body: "Hover a space’s name and Arc’s ••• appears beside it. Change the space’s icon to an emoji or a symbol, rename it in place, edit its theme colour, give it a profile or a new one, add a folder or a live folder, export the space into a folder, or delete it.",
    category: "spaces",
    src: "/releases/0.1.24/space-menu.mp4",
  },
  {
    id: "manage-spaces",
    title: "Every space side by side",
    line: "Manage Spaces… lays every space out as a card you can reorder and restyle.",
    body: "Manage Spaces… in the space menu widens the sidebar into the Library’s Spaces page: every space is a card in its own colours with its pinned and Today tabs, a brush for its theme, a handle to reorder it and its own ••• menu, and a + at the end makes a new space.",
    category: "spaces",
    src: "/releases/0.1.24/manage-spaces.mp4",
  },
  {
    id: "drag-to-space",
    title: "Drag a tab into another space",
    line: "Hold a dragged tab over a space’s icon and Cra takes you there.",
    body: "Hold a dragged tab or folder over a space’s icon at the bottom of the sidebar and Cra switches to that space, so you can drop it exactly where you want it, new spaces included. Hold it near the top or bottom of the list and the list scrolls.",
    category: "spaces",
    gem: true,
    src: "/releases/0.1.6/move-between-spaces.mp4",
  },
  {
    id: "move-to-space",
    title: "Move a tab to a space and go with it",
    line: "⌃⌘1–9 sends the tab you’re on to that space, and you with it.",
    body: "⌃⌘1 to ⌃⌘9 move the tab you’re on to that space’s Today and take the window there with it, and so do the command bar’s Move Tab to <space> and the sidebar’s Move to ▸ <space>. A tab in a split brings its split along.",
    category: "spaces",
    keys: [["⌃", "⌘", "1–9"]],
    gem: true,
    src: "/releases/0.1.26/move-to-space.mp4",
  },
  {
    id: "collapse-pinned",
    title: "Fold away pinned tabs",
    line: "Click a space’s name to tuck its pinned tabs out of the way.",
    body: "Click a space’s name to fold away its pinned tabs and click again to bring them back. The pinned tab you are on stays visible.",
    category: "spaces",
    gem: true,
    src: "/releases/0.1.5/collapse-pinned.mp4",
  },
  {
    id: "reorder-spaces",
    title: "Reorder spaces by dragging",
    line: "Press a space’s icon and drag it left or right.",
    body: "Press a space at the bottom of the sidebar and drag it left or right. The other spaces slide out of the way, and Cra remembers the new order.",
    category: "spaces",
    src: "/releases/0.1.13/reorder-spaces.mp4",
  },
  {
    id: "narrow-sidebar",
    title: "A sidebar as narrow as Arc’s",
    line: "Drag it down to 164 pt, or drag it shut.",
    body: "Drag the sidebar’s edge: a slow drag snaps to 228 pt, where four favorites fit, and below 212 pt the header turns into Arc’s narrow one with ← → and a ••• menu. Keep going under 82 pt and the sidebar hides; ⌘S brings it back.",
    category: "spaces",
    keys: [["⌘", "S"]],
    src: "/releases/0.1.37/narrow-sidebar.mp4",
  },
  {
    id: "hidden-sidebar",
    title: "Hide the sidebar",
    line: "⌘S hides it; rest the pointer at the window’s edge and it springs out.",
    body: "With the sidebar hidden, rest the pointer at the window’s left edge for a tenth of a second and the sidebar springs out over the page on Arc’s curve, with Arc’s soft shadow. Move away and it slides back.",
    category: "spaces",
    keys: [["⌘", "S"]],
    src: "/releases/0.1.37/hidden-sidebar.mp4",
  },
  {
    id: "plus-menu",
    title: "The + menu",
    line: "New space, folder, Easel, Boost, split or tab from one button.",
    body: "The + at the bottom of the sidebar opens Arc’s creation menu in the space’s colours: New Space, New Folder, New Easel, New Boost, New Split and New Tab.",
    category: "spaces",
    src: "/releases/0.1.37/plus-menu.mp4",
  },
  {
    id: "space-dots",
    title: "Dots for spaces",
    line: "A space without an icon is a dot in the dock, as in Arc.",
    body: "Remove a space’s icon and the dock shows Arc’s dot for it, black on a light space and white on a dark one, stronger for the space you’re in. With more spaces than the dock fits, every space but the open one becomes a small dot.",
    category: "spaces",
    src: "/releases/0.1.36/space-dots.mp4",
  },
  {
    id: "hide-space-header",
    title: "One space, no header",
    line: "Don’t use spaces? Hide the header and it’s just your tabs.",
    body: "If you only use one space, right-click its name and choose Hide Space Header, Arc’s option for people who don’t use spaces. The name and the space’s icon at the bottom of the sidebar go away. It’s also in Settings ▸ Tabs.",
    category: "spaces",
    src: "/releases/0.1.21/hide-space-header.mp4",
  },
  {
    id: "library",
    title: "Swipe into the Library",
    line: "Downloads, your spaces and archived tabs, one swipe past your first space.",
    body: "Swipe two fingers right past your first space and the Library slides in like another space, with Downloads, Spaces and Archived Tabs, and the sidebar widens as it comes. The Library button and ⇧⌘L open it too.",
    category: "spaces",
    keys: [["⇧", "⌘", "L"]],
    src: "/releases/0.1.25/library-swipe.mp4",
  },
  {
    id: "profiles",
    title: "A profile per space",
    line: "Keep work sign-ins and cookies apart from personal ones.",
    body: "Settings ▸ Profiles lists your profiles and how many spaces use each. Give a space its own profile with Spaces ▸ Change Profile and its sign-ins, cookies and extensions stay apart from the rest; a new space starts on the profile of the one you’re in, as in Arc.",
    category: "spaces",
    src: "/releases/0.1.11/profiles.png",
  },

  // Command bar
  {
    id: "command-bar",
    title: "A command bar that learns",
    line: "Tabs, archive, history and every action, ranked by what you pick.",
    body: "⌘T searches open tabs, the archive, history, a bundled list of popular domains and every action in the app. It remembers what you pick for each query, so your choice climbs to the top next time.",
    category: "command",
    keys: [["⌘", "T"]],
    src: "/releases/0.1.0/command-bar.mp4",
  },
  {
    id: "command-actions",
    title: "Actions on Tab",
    line: "⌘T, then Tab: every action with its shortcut, the ones you use most first.",
    body: "Press Tab on the empty command bar and an Actions pill lists the browser’s actions with their shortcuts: new windows, splits, spaces, the lot. Typing narrows them; Backspace or Escape leaves.",
    category: "command",
    keys: [["⌘", "T"], ["⇥"]],
    gem: true,
    src: "/releases/0.1.32/command-bar-actions.mp4",
  },
  {
    id: "site-search",
    title: "Site Search",
    line: "Type “youtube”, press Tab, and you’re searching YouTube.",
    body: "Start typing a site in the command bar and press Tab to search it directly: YouTube, GitHub, Wikipedia, Google Drive, Reddit, Spotify and a dozen more. The site’s pill sits in front of the field and the suggestions take its colour.",
    category: "command",
    keys: [["Tab"]],
    gem: true,
    src: "/releases/0.1.20/site-search.mp4",
  },
  {
    id: "tab-search",
    title: "Search your tabs with %",
    line: "Type % and Tab to search only the tabs in this space.",
    body: "Type % in the command bar and press Tab: a Tabs pill appears and whatever you type next searches only the open tabs of the space you’re in. Return switches to the tab. Arc has no tab search, so this is built from Arc’s own scoped search.",
    category: "command",
    keys: [["%", "Tab"]],
    gem: true,
    craOnly: true,
    src: "/releases/0.1.24/tab-search.mp4",
  },
  {
    id: "background-tabs",
    title: "Open pages in the background",
    line: "⌘Return opens the page behind the one you’re reading.",
    body: "Type an address or a search in the command bar or the URL editor and press ⌘Return: the page opens in a new tab at the top of Today and the tab you’re on stays in front. The bar stays open with what you typed, so each ⌘Return opens one more.",
    category: "command",
    keys: [["⌘", "↩"]],
    gem: true,
    src: "/releases/0.1.26/background-tabs.mp4",
  },
  {
    id: "clear-cookies",
    title: "Clear cookies for one site",
    line: "Type “clear” in the command bar when a site gets stuck.",
    body: "Type “clear” in the command bar for Clear Cache and Refresh and Clear Cookies and Refresh. Cookies are cleared for the site you’re on, then the page reloads. Both are also in the View menu.",
    category: "command",
    gem: true,
    src: "/releases/0.1.21/clear-cookies.mp4",
  },

  // Tabs & folders
  {
    id: "today",
    title: "Tabs that tidy themselves",
    line: "Today tabs go to the archive after 12 hours to 30 days.",
    body: "Pinned tabs stay; everything in Today is archived after a while you choose, from 12 hours to 30 days. Nothing is lost: archived tabs are in the Library and in the command bar, and ⌘Y shows them with your history.",
    category: "tabs",
    keys: [["⌘", "Y"]],
    clip: {
      name: "archive",
      alt: "⌘Y slides the Library into the sidebar on Archived Tabs: Kerning – Wikipedia under Today, The Linear Method and Figma Community under Yesterday, then older days, and the pointer moves down the list",
      width: 1100,
      height: 700,
      density: 1,
    },
  },
  {
    id: "peek",
    title: "Peek",
    line: "Shift-click any link to read it over the page, then let it go.",
    body: "A link to another site in a favorite or pinned tab opens in a Peek, a card over the dimmed page with its own bar, so the tab you pinned stays where it is. Shift-click opens any link in one. The card grows out of the link you clicked and closes back into it, and a link inside it that opens a new tab lands in your space. ⌘W, Escape or a click outside sends it back, ⇧⌘T brings it back, and the buttons beside it keep it as a tab or add it to a split.",
    category: "tabs",
    keys: [["⇧", "click"]],
    gem: true,
    src: "/releases/0.1.32/peek-from-link.mp4",
  },
  {
    id: "tab-switcher",
    title: "Tab switcher",
    line: "⌃Tab flips through your five most recent tabs, with previews.",
    body: "Hold ⌃ and press Tab to flip through your five most recent tabs in the space, with a preview of each, like ⌘Tab for apps. Release ⌃ to switch, or press Esc to stay.",
    category: "tabs",
    keys: [["⌃", "Tab"]],
    gem: true,
    src: "/releases/0.1.11/tab-switcher.mp4",
  },
  {
    id: "folder-preview",
    title: "Folder previews",
    line: "Hover a closed folder to search its tabs without opening it.",
    body: "Hover a closed folder and its tabs appear beside it, newest first, with a search field. Type to narrow them down and pick one without opening the folder. Pick a tab inside a closed folder from anywhere and it shows right under the folder.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.23/folder-preview.mp4",
  },
  {
    id: "folder-icons",
    title: "Folder icons",
    line: "Put one of Arc’s 24 symbols on a folder.",
    body: "Right-click a folder ▸ Change Icon… for Arc’s picker. The symbol sits on the folder’s front panel and turns with it as the folder opens and closes.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.36/folder-icons.mp4",
  },
  {
    id: "live-folders",
    title: "GitHub live folders",
    line: "A folder that fills itself with your pull requests and reviews.",
    body: "Right-click the sidebar or the space’s name and choose Live Folders ▸ GitHub. The folder fills itself with your open pull requests and review requests, using the GitHub account you’re signed in to in that space, and keeps them up to date.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.14/live-folders.mp4",
  },
  {
    id: "gitlab-live-folders",
    title: "GitLab live folders",
    line: "Your merge requests in the sidebar, from GitLab.com or your own GitLab.",
    body: "Right-click the sidebar or the space’s name and choose Live Folders ▸ GitLab…. Enter your GitLab’s address, or leave it empty for GitLab.com, and a folder of your merge requests appears, built like the GitHub folder: the same menu, filters and refresh, signed in with the space’s profile. Add one per GitLab instance.",
    category: "tabs",
    craOnly: true,
    src: "/releases/0.1.34/gitlab-folder.mp4",
  },
  {
    id: "back-to-referrer",
    title: "Back closes a link’s tab",
    line: "Back on a tab a link opened takes you to the tab it came from.",
    body: "A tab opened by a link remembers where it came from. Once its own history runs out, Back closes it and shows that tab again, as in Arc. Every tab also keeps its back and forward list across a relaunch.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.37/back-closes-tab.mp4",
  },
  {
    id: "edit-pinned-url",
    title: "Edit a pinned URL",
    line: "Choose the page a pinned tab goes back to.",
    body: "Right-click a pinned tab or a favorite and choose Edit Pinned URL… to change the address it opens. Replace Pinned URL with Current pins the page you’ve navigated to instead. A tab still on its pinned page goes to the new address, and one you’ve browsed away keeps its page.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.25/edit-pinned-url.mp4",
  },
  {
    id: "back-to-pinned",
    title: "Back to the pinned page",
    line: "A slash says a pinned tab has wandered; its icon takes it home.",
    body: "When a pinned tab leaves its page, a slash sits between its icon and its name. Hover the icon to see “Back to Pinned URL” and the pinned page’s own icon, and click to go back. Hold ⌘ and click to keep the page you were on as a new Today tab while the pinned tab goes home. A favorite goes home with a double-click.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.28/pinned-back.mp4",
  },
  {
    id: "pinned-split",
    title: "Pin a split view",
    line: "Two pages side by side, pinned like one tab.",
    body: "Drag a split view into Pinned, or press ⌘D with one of its pages open, and the whole split stays there like a pinned tab. Dropping a tab on a pinned tab makes a pinned split right in its place. ⌘W closes it and keeps it pinned. A split view can be a favorite too.",
    category: "tabs",
    keys: [["⌘", "D"]],
    src: "/releases/0.1.21/pinned-split.mp4",
  },
  {
    id: "tidy-tabs",
    title: "Tidy Tabs",
    line: "One click sorts Today into named groups, on your Mac’s own Apple Intelligence.",
    body: "Hover the Today divider once it holds six tabs and Tidy appears beside Clear, as in Arc Max. The Mac’s own model sorts the loose tabs under named groups, and ⌘Z undoes it. Settings ▸ Max also has Tidy Tab Titles, which gives a tab you pin a short name, and Tidy Downloads, which gives a finished download a readable one. Nothing leaves the Mac, and the features show only with Apple Intelligence on.",
    category: "tabs",
    gem: true,
    src: "/releases/0.1.31/tidy-tabs.mp4",
  },
  {
    id: "background-links",
    title: "Links in background tabs",
    line: "Open Link in New Tab leaves you on the page you’re reading, as in Arc.",
    body: "A page’s Open Link in New Tab adds the tab to the sidebar behind the page, scroll and focus kept, as Arc does. To go to the new tab instead, turn on Settings ▸ Tabs ▸ “Open Link in New Tab” switches to the new tab. ⌘-click always opens in the background, ⇧⌘-click always switches.",
    category: "tabs",
    src: "/releases/0.1.37/open-link-new-tab.mp4",
  },
  {
    id: "tab-sleep",
    title: "Sleeping tabs",
    line: "Tabs you haven’t looked at stop working and give their memory back, like in Arc.",
    body: "Like Arc: a tab you haven’t looked at for 30 minutes is frozen, and after 4 hours it frees its memory and comes back where you left it, history and scroll included, when you open it. The 10 tabs you used last are never touched, and neither are tabs playing sound, recording, on a call, holding something you typed or allowed to send notifications. Settings ▸ Tabs ▸ Tab Cleanup changes the time, or frees memory when the Mac runs short.",
    category: "tabs",
  },

  {
    id: "favorite-previews",
    title: "Gmail and Calendar previews",
    line: "Hover a Gmail favorite for your unread mail, Calendar for today’s meetings.",
    body: "Hover a Gmail favorite for your unread mail; a click opens it. A Google Calendar favorite shows today’s timeline, counts down to your next meeting on its tile and offers a Join link from two minutes before a call. ⌃⌘J joins the next call. Both use the Google sign-in of that space.",
    category: "tabs",
    keys: [["⌃", "⌘", "J"]],
    gem: true,
    src: "/releases/0.1.35/favorite-previews.mp4",
  },
  // Windows & media
  {
    id: "split-view",
    title: "Split view",
    line: "Up to four pages in one tab, side by side or stacked.",
    body: "⌃⇧= opens another page beside the current one, up to four panes. Drag the gaps to resize, flip between side by side and stacked, and the split stays in the sidebar like any tab.",
    category: "windows",
    keys: [["⌃", "⇧", "="]],
    src: "/releases/0.1.0/split-view.mp4",
  },
  {
    id: "link-split",
    title: "Open Link in Split View",
    line: "Right-click a link to open it beside the page you’re on.",
    body: "Open Link in Split View in a link’s right-click menu opens it as a new pane next to the page, up to four panes. From a pinned tab the split goes to Today, as Add Split View does.",
    category: "windows",
    craOnly: true,
    src: "/releases/0.1.36/link-split.mp4",
  },
  {
    id: "little-windows",
    title: "Little Windows",
    line: "Links from other apps open small; ⌘O keeps them.",
    body: "Links from other apps open in a small window with no sidebar. Close it and the page goes to the archive; press ⌘O and it moves into a space with the page still live. ⌥⌘N opens an empty one.",
    category: "windows",
    keys: [["⌥", "⌘", "N"], ["⌘", "O"]],
    src: "/releases/0.1.0/little-windows.mp4",
  },
  {
    id: "blank-window",
    title: "Blank Window",
    line: "A window with a sidebar of its own, no spaces loaded.",
    body: "File ▸ Blank Window opens a window whose sidebar is just “This Window”: no spaces, favorites or pinned tabs, and its tabs show in no space. Closing it closes its tabs. Move to… sends them to a space in the main window, as in Arc.",
    category: "windows",
    keys: [["⌃", "⌘", "N"]],
    src: "/releases/0.1.33/blank-window.mp4",
  },
  {
    id: "tab-tear-off",
    title: "Drag a tab out",
    line: "Let go of a tab outside the window and it gets one of its own.",
    body: "Drag a tab from the sidebar and let go outside every Cra window: it moves into a new Blank Window the size of the one it left, centred where you dropped it, with its page as it was. Drop it on another window’s sidebar and it moves there.",
    category: "windows",
    gem: true,
    src: "/releases/0.1.33/tab-drag-out.mp4",
  },
  {
    id: "air-traffic-control",
    title: "Air Traffic Control",
    line: "Send Meet links to your work space and everything else to a Little Window.",
    body: "Choose where links from other apps open: send Google Meet to your work space, everything else to a Little Window. Find it in Settings ▸ Tabs ▸ Links. A route to a Little Window can name its space, so the page opens signed in where that space is. Your Arc routes come along when you import.",
    category: "windows",
    gem: true,
    src: "/releases/0.1.10/air-traffic-control.png",
  },
  {
    id: "now-playing",
    title: "Now playing",
    line: "Leave a tab that’s playing and its controls wait in the sidebar.",
    body: "Leave a tab that’s playing music or a video and a card appears at the bottom of the sidebar. Hover it to see every tab that’s playing, with play and pause, previous and next track, a volume slider and, for videos, Picture in Picture.",
    category: "windows",
    src: "/releases/0.1.23/now-playing.mp4",
  },
  {
    id: "protected-media",
    title: "Spotify, Netflix and Disney+",
    line: "DRM services play in Safari’s engine inside Cra, with Apple’s FairPlay.",
    body: "The big streaming services refuse Chromium browsers without Google’s paid Verified Media Path certificate. Cra opens their players in Safari’s engine instead, where FairPlay plays them, in a tab, split view, Little Window or Picture in Picture. Any other site that asks for DRM gets a Safari’s Engine switch in the Site Control Center.",
    category: "windows",
    src: "/releases/0.1.31/protected-media.mp4",
  },
  {
    id: "pip",
    title: "Picture in Picture by itself",
    line: "Switch away from a playing video and it pops out.",
    body: "Leave a tab with a video playing and it floats in Picture in Picture on its own, so you keep watching while you browse. Back to Tab in its controls takes you to the page it came from.",
    category: "windows",
    clip: {
      name: "pip",
      alt: "Big Buck Bunny plays in a tab; ⌃Tab switches to crabrowser.app and the video floats on in a Picture in Picture window above Cra, then ⌃Tab back puts it into its page again",
      width: 1120,
      height: 970,
      density: 1,
    },
  },
  {
    id: "incognito",
    title: "More windows, and incognito",
    line: "⌘N for another window, ⇧⌘N for one that’s never saved.",
    body: "⌘N opens another window on the space you’re in, and ⇧⌘N opens an incognito window whose tabs are never saved. A tab moves between windows without reloading.",
    category: "windows",
    keys: [["⌘", "N"], ["⇧", "⌘", "N"]],
    src: "/releases/0.1.11/incognito.jpg",
  },

  // Look & feel
  {
    id: "loading-bar",
    title: "A loading bar up top",
    line: "A thin bar at the top middle of the window while a page loads.",
    body: "While a page loads, a thin bar runs at the top middle of the window, above the page, as in Arc. Contributed by Kevin McKelvin.",
    category: "look",
    src: "/releases/0.1.28/loading-bar.mp4",
  },
  {
    id: "slow-response",
    title: "Still waiting",
    line: "A site that doesn’t answer says so, with Stop Loading.",
    body: "When a site takes the connection but sends nothing for 10 seconds, a toast says “Still waiting for <site> to respond”, with Stop Loading, instead of leaving a blank page. It goes as soon as the page arrives.",
    category: "windows",
    craOnly: true,
    src: "/releases/0.1.36/slow-response.mp4",
  },
  {
    id: "theme-editor",
    title: "Arc’s theme editor",
    line: "Pick a space’s colours, gradient and grain on Arc’s colour pad.",
    body: "A card’s brush, or Edit Theme Color… in the space menu, opens the theme editor beside the sidebar: a colour pad where the angle picks the hue and the distance the saturation, Auto, Light and Dark, one to three colours, a wave slider for the intensity and a dial for the grain.",
    category: "look",
    src: "/releases/0.1.24/theme-editor.mp4",
  },
  {
    id: "theme-halves",
    title: "Themes with a light and a dark half",
    line: "A space on Auto changes colour with macOS’s light and dark mode.",
    body: "Set a space’s theme to Auto and it gets a light half and a dark half, shown as macOS switches between light and dark, as Arc’s Auto themes do. An Arc import keeps both halves.",
    category: "look",
    src: "/releases/0.1.29/theme-halves.mp4",
  },
  {
    id: "sidebar-address-bar",
    title: "No toolbar, unless you want one",
    line: "The address lives in the sidebar; ⇧⌘D brings the toolbar back.",
    body: "The toolbar above the page is off by default: the URL sits in a pill at the top of the sidebar, with back, forward and reload beside the sidebar toggle, and your pinned extensions and Copy Link in the pill. ⇧⌘D brings the toolbar back, and ⌘S hides the sidebar.",
    category: "look",
    keys: [["⇧", "⌘", "D"], ["⌘", "S"]],
    src: "/releases/0.1.3/sidebar-address-bar.mp4",
  },
  {
    id: "edge-to-edge",
    title: "Pages edge to edge",
    line: "Drop the margin and rounded card if you like a classic browser.",
    body: "Turn on Settings ▸ Tabs ▸ Pages fill the window edge to edge and the page loses its margin and rounded card, with the sidebar shown or hidden. Only the window’s own corners stay round. It’s off by default.",
    category: "look",
    src: "/releases/0.1.22/edge-to-edge.jpg",
  },
  {
    id: "app-icon",
    title: "Choose Cra’s icon",
    line: "Four icons, or drop in an image of your own.",
    body: "Settings ▸ General ▸ App Icon has Segments, Midnight, Mono and Violet, or use an image of your own. Cra sizes it to match the other icons in the Dock, and the Dock keeps it after Cra quits.",
    category: "look",
    src: "/releases/0.1.37/violet-icon.png",
  },
  {
    id: "extension-icons",
    title: "Quiet extension icons",
    line: "Draw a loud extension icon in the toolbar’s ink, or swap it for a symbol.",
    body: "Right-click a pinned extension, or use Extensions ▸ Toolbar Icons, to draw it in the toolbar’s ink, swap it for a symbol or an image of your own, or go back to the original. Badges and icons still follow what the extension sets while it runs.",
    category: "look",
    src: "/releases/0.1.18/extension-icons.png",
  },

  {
    id: "boosts",
    title: "Boosts",
    line: "Restyle any site: its colours, fonts and size, or your own CSS and JavaScript.",
    body: "Type “New Boost” in the command bar on any site. Turn the colour knob to re-tint the page, pick a font, size and case, Zap away the parts you never want to see, or open Code for your own CSS and JavaScript, with an eyedropper to pick an element. Library ▸ Boosts lists them; hover one for its switch.",
    category: "look",
    gem: true,
    src: "/releases/0.1.35/boost-editor.mp4",
  },
  // Tools & privacy
  {
    id: "capture",
    title: "Capture",
    line: "⇧⌘2, then click an element or drag a region to copy, save or send it.",
    body: "⇧⌘2, or the camera in the Site Control Center, greys the page and rings the element under the pointer, as Arc’s Capture does. Click to take that element or drag to take a region, then Copy, Save…, Send via iMessage… or Retake from the menu beside it. ⌘C and ⌘S work there too, and Esc leaves.",
    category: "tools",
    keys: [["⇧", "⌘", "2"]],
    gem: true,
    src: "/releases/0.1.30/capture.mp4",
  },
  {
    id: "copy-markdown",
    title: "Copy the link as Markdown",
    line: "⌥⇧⌘C copies [Page title](url), ready to paste.",
    body: "⇧⌘C copies the page’s address. Add ⌥ and you get the title and the address as a Markdown link, ready for notes, issues and chats.",
    category: "tools",
    keys: [["⇧", "⌘", "C"], ["⌥", "⇧", "⌘", "C"]],
    gem: true,
    clip: {
      name: "markdown",
      alt: "On crabrowser.app, ⇧⌘C shows “Copied Current URL” in a toast at the top right of the page, then ⌥⇧⌘C shows “Copied URL as Markdown”",
      width: 560,
      height: 340,
      density: 1,
    },
  },
  {
    id: "developer-mode",
    title: "Developer Mode",
    line: "The full URL and Chrome DevTools, per site.",
    body: "⌃D turns on Developer Mode for the site you’re on: the full URL, a reload menu with Clear Cookies and Clear Cache, and Chrome DevTools with ⌥⌘I.",
    category: "tools",
    keys: [["⌃", "D"], ["⌥", "⌘", "I"]],
    clip: {
      name: "devmode",
      alt: "On crabrowser.app, ⌃D turns the address bar purple with the full https://crabrowser.app/ address and the developer buttons, ⌥⌘I opens Chrome DevTools docked beside the page, then DevTools closes and ⌃D turns Developer Mode off",
      width: 1100,
      height: 700,
      density: 1,
    },
  },
  {
    id: "side-panels",
    title: "Extension side panels",
    line: "MetaMask and other side-panel extensions open beside the page.",
    body: "An extension that uses Chrome’s side panel, such as MetaMask, opens it in a card to the right of the page: one per window, kept across tab switches, resizable, with a close button. Arc never showed these, so MetaMask’s button did nothing there.",
    category: "tools",
    craOnly: true,
  },
  {
    id: "page-menu",
    title: "Arc’s right-click menu",
    line: "Chromium’s own Mac menu with Arc’s items and extension icons.",
    body: "Right-click a page for Chromium’s native Mac menu, with extension icons, Look Up, Writing Tools, Speech and Services, and Arc’s items: Open Link in Little Window, one Inspect on the element, and Translate with Save As… and Print….",
    category: "tools",
    src: "/releases/0.1.33/context-menu.mp4",
  },
  {
    id: "context-menus",
    title: "Shortcuts everywhere",
    line: "Arc’s shortcuts, shown in every menu and rebindable in Settings.",
    body: "Cra ships Arc’s keyboard shortcuts. Right-click menus on tabs, favorites, spaces and splits show each item’s shortcut, and Settings records new ones, your own from keybindings.json included.",
    category: "tools",
    src: "/releases/0.1.27/context-menu.png",
  },
  {
    id: "downloads",
    title: "Downloads in the Library",
    line: "A download flies into the Library button; hover it to see your recent ones.",
    body: "A download flies into a bin on the Library button, and hovering the button shows your recent downloads with their size, progress and speed. ⇧⌘J opens Downloads in the Library. Each profile picks its own download folder, or asks where to save every file, in Settings ▸ Profiles.",
    category: "tools",
    keys: [["⇧", "⌘", "J"]],
    src: "/releases/0.1.11/downloads.mp4",
  },
  {
    id: "download-actions",
    title: "Pause a download",
    line: "Right-click a download to pause, resume or cancel it.",
    body: "Right-click a download in the Library or the tray for Arc’s menu: open or copy it, Show in Finder, Cancel, Hide from Cra or Move to Trash, plus Pause and Resume. While downloads run the Library button carries a progress ring, and quitting asks first.",
    category: "tools",
    src: "/releases/0.1.37/download-pause.mp4",
  },
  {
    id: "share",
    title: "Share a page",
    line: "File ▸ Share… sends the page by AirDrop, Mail or Messages.",
    body: "File ▸ Share… opens the Mac’s share menu for the page in front: AirDrop, Mail, Messages, Notes, Reading List and the rest.",
    category: "tools",
    src: "/releases/0.1.37/file-menu.png",
  },
  {
    id: "find",
    title: "Find in page, counted",
    line: "⌘F shows which match you are on, like “2/7”.",
    body: "The find bar shows which match you are on and how many there are, and clicking the page while it is open works as usual.",
    category: "tools",
    keys: [["⌘", "F"]],
    src: "/releases/0.1.9/find-count.mp4",
  },
  {
    id: "https-only",
    title: "Always use secure connections",
    line: "Every site over HTTPS, and a question before an insecure one.",
    body: "Turn this on in Settings ▸ Privacy and Cra loads every site over HTTPS. When a site doesn’t support it, Cra asks before opening the insecure page. Ads and trackers are blocked by a built-in list, on by default.",
    category: "tools",
    src: "/releases/0.1.14/https-only.png",
  },
  {
    id: "performance",
    title: "A performance recorder on your Mac",
    line: "See what slowed Cra down. Nothing leaves the Mac.",
    body: "Settings ▸ Performance shows what Cra records about its own speed: freezes and what came just before them, CPU and memory per process, slow pages and crashed tabs. Help ▸ Export Diagnostics adds it when you choose to send a report.",
    category: "tools",
    craOnly: true,
    src: "/releases/0.1.27/performance.png",
  },
  {
    id: "start-new-tab",
    title: "Start on a new tab",
    line: "Open Cra on the command bar instead of your last page.",
    body: "Settings ▸ Advanced ▸ When opening Cra, start on a new tab: your tabs stay where they were, none of them loads, and the command bar waits for a new tab. Off by default, as Arc always opens on your last tab.",
    category: "tools",
    craOnly: true,
    src: "/releases/0.1.36/start-new-tab.png",
  },
  {
    id: "update-toast",
    title: "Update toast",
    line: "With the sidebar hidden, a waiting update comes as a toast.",
    body: "The “An update is ready!” banner lives in the sidebar. With the sidebar hidden, the window in front shows it as a toast with Restart, once a launch for each update.",
    category: "tools",
    craOnly: true,
    src: "/releases/0.1.36/update-toast.mp4",
  },
  {
    id: "import",
    title: "Bring your Arc sidebar",
    line: "Spaces, pinned tabs, folders, favorites and archive, imported in one go.",
    body: "Cra imports your Arc sidebar as it is: spaces, pinned tabs, folders, favorites, the archive and your Air Traffic Control routes. Coming from somewhere else? Cra imports from Chrome, Safari, Firefox, Zen, Dia and other browsers too.",
    category: "tools",
    clip: {
      name: "import",
      alt: "Import from Arc or Dia… opens “Import now to get connected”; Arc is picked, “Select spaces to import” lists Home, Work, archived tabs and settings beside a preview, “Importing from Arc” ticks off spaces, tabs, favorites and the archive, and Cra switches to the imported Home space with its tabs in the sidebar",
      width: 1100,
      height: 700,
      density: 1,
    },
  },
  {
    id: "easels",
    title: "Easels",
    line: "A canvas for pictures, captures, notes and arrows, kept in the Library.",
    body: "File ▸ New Easel (⌃⇧E) opens a canvas with pictures, text, shapes, arrows and freehand. Paste or drop pictures and resize them from their corners, or send a capture straight to an easel from the capture menu. Library ▸ Easels shows them all and opens one in Peek.",
    category: "tools",
    keys: [["⌃", "⇧", "E"]],
    gem: true,
    src: "/releases/0.1.35/easel-tools.mp4",
  },
  {
    id: "media-library",
    title: "Media in the Library",
    line: "Your recent screenshots, pictures and videos, a click from any page.",
    body: "Turn on Media in the Library and your recent screenshots, pictures and videos show in a grid. A click opens a large preview; the arrow keys step through, and you can drag a picture straight into a page. Right-click the Media button to choose the folders. Nothing leaves your Mac.",
    category: "tools",
    gem: true,
    src: "/releases/0.1.35/media-preview.mp4",
  },
  {
    id: "library-filter",
    title: "Library filters",
    line: "Filter archived tabs by how they closed and where they were.",
    body: "Filter on Archived Tabs narrows the list to tabs closed automatically or by hand, and to one space or Little Windows; on Downloads, to one profile. Hover an archived tab to restore it or remove it for good.",
    category: "tools",
    src: "/releases/0.1.35/library-filter.mp4",
  },
];

const media = new Map(
  releases.flatMap((r) => r.highlights.flatMap((h) => (h.media ? [[h.media.src, { media: h.media, since: r.version }] as const] : []))),
);

export const featureList: readonly Feature[] = entries.map(({ src, clip, ...entry }) => {
  if (clip) {
    const { name, ...rest } = clip;
    return { ...entry, media: { src: `/features/${name}.mp4`, poster: `/features/${name}.jpg`, ...rest }, tilePoster: `/features/${name}-tile.jpg` };
  }
  if (!src) return entry;
  const found = media.get(src);
  if (!found) throw new Error(`features.ts: no release media at ${src}`);
  const [, version, name] = src.match(/^\/releases\/([^/]+)\/(.+)\.mp4$/) ?? [];
  return { ...entry, ...found, ...(name ? { tilePoster: `/features/${version}-${name}.jpg` } : {}) };
});

/**
 * Tile posters in public/features/ are made from the clips with
 *   ffmpeg -ss <65% of duration> -i <clip> -frames:v 1 -vf "scale='min(760,iw)':-2" -q:v 4 public/features/<version>-<name>.jpg
 */

/** The tour at the top of the page, played in this order. */
export const tour: readonly string[] = ["spaces", "command-bar", "split-view", "little-windows", "peek"];

export const featuresPage = {
  eyebrow: "Feature wall",
  title: "Everything Cra can do",
  lede: "Most people used a fraction of Arc. Here is the rest, every clip recorded in Cra itself. Hover a tile to play it, click to read more.",
  tourHeading: "Start here",
  wallHeading: "And everything else",
  gemsLabel: "Hidden gems",
  gemsHint: "Things most Arc users never found",
  allLabel: "Everything",
} as const;
