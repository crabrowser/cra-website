/**
 * Release history. The newest release comes first. `highlights` feed the
 * release notes page; `changes` feed the terse changelog.
 */

/**
 * A clip or still shown under a highlight. Files live in
 * public/releases/<version>/ and are made by scripts/release-clip.sh, which
 * prints this object. A `.mp4` src plays as a muted loop; anything else is an
 * image. `width` and `height` are the file's pixel size; `density` is pixels
 * per CSS pixel (default 2, a Retina capture), capped at the column width.
 */
export type ReleaseMedia = {
  src: string;
  poster?: string;
  alt: string;
  width: number;
  height: number;
  density?: number;
};

export type Release = {
  version: string;
  date: string;
  title: string;
  /**
   * The whole release in a paragraph, for the feed, search engines and the
   * GitHub notes. The release page shows only its first two sentences as the
   * intro (or `lede`, when those run long) and its "Thank you" sentences at the end.
   */
  summary: string;
  /** The page's intro when the summary's first sentences don't make a short one. */
  lede?: string;
  /**
   * `body` is prose for one feature. A run of fixes or small changes goes in
   * `items`, one fix per item with its credit, never as a paragraph of
   * sentences; `body` can then introduce the list or be left out.
   */
  /** `lead` shows a highlight with no clip as one of the page's features, as a headline story. `benchmarks` shows cards
   * under its title, in place of a clip: "rivals" the site's benchmark grid (Cra against other browsers, as on
   * /benchmarks), "since" Cra against its own earlier release (src/content/release-bench/<version>.json, for the notes
   * only). Both from the bench's data. */
  highlights: readonly {
    title: string;
    body?: string;
    items?: readonly string[];
    media?: ReleaseMedia;
    lead?: boolean;
    benchmarks?: "rivals" | "since";
  }[];
  changes: { added: readonly string[]; changed: readonly string[]; fixed: readonly string[] };
  /**
   * Public GitHub sponsors this release thanks. They lead the page, under the
   * title, with their avatars and `sponsorThanks`; cra's scripts/sponsors.py reads
   * the logins here to know who has been thanked. The summary's thank-you is for
   * work only (pull requests, reports), so a sponsor who also did work is thanked
   * there a second time, for that work.
   */
  sponsors?: readonly { login: string; name: string }[];
  /**
   * A hotfix out soon after the release it repairs, by that release's version. It has its own page, but /release-notes
   * stays on the release it repairs, which says what the hotfix fixed in a line at the top (`lede`).
   */
  patchOf?: string;
};

/** "Thank you, A and B, for sponsoring Cra.", the line that opens a release's notes. */
export function sponsorThanks(release: Release) {
  const names = (release.sponsors ?? []).map((s) => s.name);
  if (!names.length) return null;
  // A long list (1.0 thanked every public sponsor) reads as a wall; the avatars below carry the names.
  if (names.length > 6) return "Thank you to everyone who sponsors Cra.";
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];
  return `Thank you, ${list}, for sponsoring Cra.`;
}

export const releases: readonly Release[] = [
  {
    version: "1.0.9",
    date: "2027-01-02",
    title: "Folders become Spaces, and splits on an Option-click",
    lede: "Cra 1.0.9 turns a folder into a Space, joins and separates split panes with an Option-click, can tidy new tabs by itself, and fixes what you reported since 1.0.8.",
    summary:
      "Cra 1.0.9 turns a folder into a Space of its own, and an Option-click joins a tab to the open page or takes a pane out. Max can tidy new tabs by itself, cards can be for Today only, and Cra imports from Aside. The command bar looks and behaves more like Arc’s, and there are well over a hundred fixes. Thank you, 0xJeu, Abrar Zha, Ajitem Sahasrabuddhe, Ammaar Alam, Andrés Catalán, Daddio, Dom Bavetta, golfettina, gwsbhqt, Jordy Koppen, Julia Hoang, Kaloyanes, kinorai, lasseveenliese, Nino Vitale, Nitin Gupta, OwenSalah-sk, PaSSw0rds, Philippe Beaudequin, Satoshi Morita, Serhii Tuniehov, Shirish Pothi, Villads Valur, Yaman Devrim and BrThanasak, for the pull requests, and everyone who reported a bug.",
    sponsors: [
      { login: "0x-d2", name: "Alihan Kekeva" },
      { login: "samborek", name: "Michal Sambora" },
      { login: "howiekremer-dotcom", name: "howiekremer-dotcom" },
      { login: "kpivert", name: "Kurtis Pivert" },
    ],
    highlights: [
      {
        title: "Turn a folder into a Space",
        lead: true,
        media: {
          src: "/releases/1.0.9/folder-to-space.mp4",
          poster: "/releases/1.0.9/folder-to-space.jpg",
          alt: "A right-click on the Launch folder opens its menu, Turn “Launch” into Space is picked, and the window shows a green Space named Launch with the folder’s four tabs",
          width: 1520,
          height: 968,
        },
        body: "A folder that has outgrown the sidebar can become a Space. Pick Turn into Space in its menu, and the Space takes the folder’s name, icon and tabs, on the same profile. It works for tab groups too. Thank you, jiqimaogou, for #3239.",
      },
      {
        title: "Split View on an Option-click",
        media: {
          src: "/releases/1.0.9/option-split.mp4",
          poster: "/releases/1.0.9/option-split.jpg",
          alt: "With Option held, a click on OKLCH in the sidebar opens it beside the page in Split View, and another on its pane in the sidebar takes it out again",
          width: 1520,
          height: 968,
        },
        items: [
          "Hold ⌥ and click a tab to open it beside the page you’re on. Hold ⌥ and click a pane’s ✕, or its name, to take it out of the split and keep the tab (PR #3255, Ammaar Alam).",
          "Settings ▸ Tabs & Links has a switch for making splits by dragging a tab onto another (#3099, Allen Mackley).",
          "Leaving a rename untouched no longer undoes an unnamed split or link group (#3138, PR #3141, gwsbhqt).",
        ],
      },
      {
        title: "New tabs tidy themselves",
        media: {
          src: "/releases/1.0.9/auto-tidy.mp4",
          poster: "/releases/1.0.9/auto-tidy.jpg",
          alt: "Eight tabs open in the background. After a short wait, sped up here, they sort themselves into groups named Planets, Fonts and Swift, and one tab stays loose",
          width: 1520,
          height: 968,
        },
        items: [
          "Tidy new tabs automatically, in Settings ▸ Max, sorts new tabs into groups without the button. It’s off until you turn it on, and the tab you’re looking at stays where it is (#3250, Smeet Parmar).",
          "Tidy Tabs no longer puts every YouTube video in one group (#2974, itsabttech-maker).",
        ],
      },
      {
        title: "Cards in Today only",
        media: {
          src: "/releases/1.0.9/cards-today.mp4",
          poster: "/releases/1.0.9/cards-today.jpg",
          alt: "In Settings, Cards in Today only is switched on and off: the pinned folder loses its card and gets it back, while the group in Today keeps its own",
          width: 1520,
          height: 968,
        },
        body: "With Open folders on cards on, a new switch under it keeps your pinned folders plain and gives only Today’s groups cards. It’s in Settings ▸ Design ▸ Sidebar. Thank you, Nino Vitale, for Discussion #2536 and PR #3155.",
      },
      {
        title: "Import from Aside",
        media: {
          src: "/releases/1.0.9/import-aside.mp4",
          poster: "/releases/1.0.9/import-aside.jpg",
          alt: "In the import window, Aside is picked and Continue pressed: its Space with 17 tabs comes over, and the sidebar shows its bookmarks, folders and open tabs",
          width: 1520,
          height: 968,
        },
        body: "Coming from Aside? Cra brings over your tabs, bookmarks, history, sign-ins and extensions. Thank you, Villads Valur, for #3146 and PR #3154.",
      },
      {
        title: "Agents record, replay and find buttons by name",
        media: {
          src: "/releases/1.0.9/agents.mp4",
          poster: "/releases/1.0.9/agents.jpg",
          alt: "An agent records a local page of orders and plays it back with its server off, then finds and presses two Ship buttons by their names",
          width: 1520,
          height: 968,
        },
        items: [
          "An agent can record what a page on your own Mac gets from its server, and play it back with the server off (#3222, Daring).",
          "It can click and type by an element’s role and name, and waits for it to appear (#3223, Daring), and add a script that runs before the page’s own (#3221, Daring).",
          "The toast says what the agent is doing, in your language.",
          "A folder name that several folders share is refused instead of guessed (Discussion #1856, jion).",
          "Uploads survive a reconnect, large replies keep every step’s result, disabled options and live folders are left alone, and clicks inside a page’s frames are checked as in the page itself (#3176 to #3184 and PRs #3185 to #3193, 0xJeu).",
        ],
      },
      {
        title: "Calendar, Peek and Picture in Picture",
        // no clip: Victor picked this release's clips
        items: [
          "Live Calendar counts down under its icon, and the next call has a Join row under your favorites, as in Arc (Discussion #3093, Brady Sewall).",
          "Press deeper on a link to open it in a Peek. Settings ▸ Tabs & Links ▸ Views has the switch (PR #3084, Kaloyanes).",
          "Turn off automatic Picture in Picture for a site from the player’s menu (#3043, PR #3215, Julia Hoang), and a player you minimized stays away for that video (#3108, Le Minh Tri).",
          "A Douyin video is still open when it comes back to its tab (#3245, CodeApe-Xiaoyin).",
          "Calendar events keep their hour on the days the clocks change (#3231, Ajitem Sahasrabuddhe), and dismissing one call leaves another with the same title alone (#3290, #3291, PRs #3302, #3303, Daddio).",
        ],
      },
      {
        title: "Command bar and addresses",
        // no clip: Victor picked this release's clips
        items: [
          "Arc’s border and corners, and a second click on New Tab or a second ⌘L closes it (#3240, #3242, PRs #3254, #3258, #3274, #3293, Abrar Zha).",
          "Every action has its own symbol, and actions that can’t do anything where you are stay out (#3207, #3208, cysazi).",
          "Home, End, ⌥← and ⌥→ move through an address as in Safari (PR #3164, Dom Bavetta; PR #3219, gwsbhqt; #3159, Assaf Arkin).",
          "Addresses with a space (#3091, Rafael Polanco), IPv6 addresses (#3086), addresses in mixed case (#3130) and encoded slashes (#3131) open as typed (PRs #3088, #3132, #3134, Philippe Beaudequin).",
          "Your own site search address wins over the built-in one (#3216, Nikhil Panju), and custom searches, Air Traffic Control, Copy URL and Never Suggest handle many more addresses right (#3195, #3196, #3263 to #3269, #3282 to #3289, Daddio; PR #3205, OwenSalah-sk).",
          "The first Quick Action after an update no longer turns into a web search.",
        ],
      },
      {
        title: "Sidebar, tabs and Spaces",
        // no clip: Victor picked this release's clips
        items: [
          "Hold ⌘ over a pinned tab and − becomes ✕, which closes it for good (PR #3228, Kaloyanes).",
          "Move Tab Up and Move Tab Down, ⌥⇧⌘↑ and ⌥⇧⌘↓ (#3087, cosin), and Unload Other Tabs in the command bar (Discussion #1308, juyiam).",
          "Tab names run closer to the edge before they’re cut (#3116, Jim), and a renamed tab you leave as it was keeps following its page (#3127, Michal Sambora).",
          "A favorite is round on clear glass from the start (#3126, Aldey Wahyu Putra; PR #3125, Kaloyanes), and black icons turn light on dark Spaces (PR #3090, Nitin Gupta).",
          "A picture in one colour keeps it while its Space is open (#3100, PR #3102, Jordy Koppen).",
          "Links, redirects and notifications for a locked Space ask you to unlock it first (#2850, PR #3149, Ajitem Sahasrabuddhe).",
          "A new tab from a favorite kept at about:blank opens on its own (#3237, Tomek Weksej).",
          "A stack of tabs you drag keeps its full width when scroll bars always show.",
          "A click just after a window comes forward no longer starts a rename (#3139, PR #3140, gwsbhqt), and the tab preview goes when the Library slides in (#3210, Shaik Mohammad Asrar Ahammad).",
          "The sidebar button stays beside the window buttons as you leave full screen (#3111), a held swipe no longer scrolls the page (#3110), and icon pickers keep their shape at the screen’s edge (#3114, Aviral katiyar).",
          "Hold a swipe back on an Apple mouse and the tab’s history opens, as on a trackpad. Back also lights up as soon as there’s a page to go back to (#3109, Aviral katiyar).",
          "VoiceOver on macOS 26 can press the sidebar’s tabs and folders.",
        ],
      },
      {
        title: "Downloads, windows and pages",
        // no clip: Victor picked this release's clips
        items: [
          "Clear Downloads, in the menu of Downloads in the Library, empties the list. It asks first, and every file stays on your Mac (Discussion #652, Angga G. Pratama).",
          "A tab that only starts a download closes by itself (#3135, ye; #3158, #3163, PRs #3166, #3168, Daddio), and Copy Download Link is in the download’s menu (#3133, 0xfyn).",
          "A second file with the same name is numbered instead of cancelled (#3121, PR #3153, Ajitem Sahasrabuddhe), and long names and Safari’s engine behave (#3137, #3161, #3162, Daddio).",
          "Your mouse’s Back and Forward buttons work in Safari’s engine and the reader, and protected video works at once on a new install (#3122, Filip Mrázek).",
          "Windows come back at their size and place, with Stage Manager too (#3106, carlopotato-cmyk), a double click on a Little Window’s title bar zooms it (PR #3174, Daddio), and one on its address no longer does on macOS 27 (#3170, Kevin Young).",
          "The toolbar follows a page’s colour more closely (PRs #3257, #3308, #3309, golfettina), a double click on it zooms the window again on macOS 27 (#685, neolytic), and one on its address selects the word.",
          "Developer tools you undock a second time take the keyboard, so ⌘W closes them and not the tab (#2150, Mike Medved).",
          "Dark websites leaves what a page hides in its own dark box hidden, like the white dots on Cloudflare’s forum, and Fingerprinting protection no longer contradicts itself (#3227, milind).",
          "A site that looked for the ad blocker’s traces no longer finds them (#3115, Jim).",
          "Copying a link shows one toast, always the same (#3156, ye), and Capture’s Save… opens in the folder you used last.",
          "Settings says why Liquid Glass is off (#3105, carlopotato-cmyk), and Air Traffic Control’s Add Address stays in reach (#3112, babblebykev, PRs #3124, #3129, Daddio).",
        ],
      },
      {
        title: "Extensions, sync and updates",
        // no clip: nothing to film
        items: [
          "Extensions install once across your tab containers, without a second welcome page (#3172, Hodwe; PR #3218, PaSSw0rds; #3175, PRs #3194, #3197, Daddio).",
          "Cra starting while an update installs over it no longer loses your sign-ins and extensions. This protects updates from 1.0.9 on. Cra also keeps the logs of its last five sessions (#3313, Dave Ceddia).",
          "The tab containers of a profile share its fonts and text sizes, and its extensions’ own data, such as Stylus’s styles. A style you make in one container shows in the others after you restart Cra (#3311, Discussion #1749, YamauchiT).",
          "Share across Profiles… works when one of them has the extension already (#3220, Paulo Molina).",
          "Bitwarden and others in your own Applications folder are found (#3142, Maxime Tourneur), Strongbox’s extension reaches its app (PR #3070, kinorai), and shifted shortcuts work on every keyboard (#3229, Ajitem Sahasrabuddhe).",
          "One Mac can keep its own settings while Spaces and tabs sync (PR #3310, golfettina), and a tab removed from the Archive stays removed on your other Macs (#3230, Ajitem Sahasrabuddhe).",
          "An automatic update waits until your Mac is awake and its Keychain open (PRs #3107, #3214, Shirish Pothi), and you update once when two releases are out (Noul on Discord).",
          "Bookmark files with untidy markup are read right (#3260 to #3262, Daddio; PR #3206, OwenSalah-sk).",
          "Folders you rename, move or delete on your iPhone follow on your Mac (jst_tan on X).",
        ],
      },
      {
        title: "Fewer crashes",
        // no clip: nothing on screen
        items: [
          "A script that runs JavaScript in every tab gets its answers back as a list. It used to quit Cra.",
          "A right-click on a very long selection opens its menu at once. It could run out of memory.",
          "Writing Tools no longer quits Cra when its text is gone.",
          "Closing a private window while an extension still looks at its page no longer quits Cra.",
        ],
      },
      {
        title: "Languages and engine",
        // no clip: Victor picked this release's clips
        body: "Japanese (Satoshi Morita), Turkish (Yaman Devrim), Ukrainian (Serhii Tuniehov) and Thai (BrThanasak) have caught up, German has grown (lasseveenliese), and sharing reads right in every language (#3251, PR #3252, Andrés Catalán; #3200, #3203, #3204, lasseveenliese). The engine is 159.0.8154.113-47, with every security fix Chrome stable has shipped.",
      },
    ],
    changes: {
      added: [
        "Turn a folder or group into a Space (#3239)",
        "Join and separate split panes with an Option-click (PR #3255)",
        "Tidy new tabs automatically (#3250)",
        "Cards in Today only (Discussion #2536)",
        "Import from Aside (#3146)",
        "Agents record and replay a local page, and find elements by role and name (#3222, #3223)",
        "Move Tab Up and Move Tab Down (#3087)",
        "Unload Other Tabs (Discussion #1308)",
        "Clear Downloads (Discussion #652)",
        "Copy Download Link (#3133)",
        "Force Touch to Peek (PR #3084)",
      ],
      changed: [
        "Live Calendar counts down under its icon, with a Join row under the favorites (Discussion #3093)",
        "The command bar has Arc’s border, and a second ⌘L closes it (#3240, #3242)",
        "Actions that can’t do anything where you are stay out of the command bar (#3207)",
        "Engine 159.0.8154.113-47",
      ],
      fixed: [
        "A script running JavaScript in every tab crashed Cra",
        "A tab that only started a download stayed open (#3135)",
        "Mouse Back and Forward did nothing in Safari’s engine (#3122)",
        "Extensions opened a welcome page for each tab container (#3172)",
        "Two releases in a row meant two updates",
        "An update installing as Cra started could cost you your sign-ins and extensions (#3313)",
      ],
    },
  },
  {
    version: "1.0.8",
    date: "2026-12-29",
    title: "Your history on a swipe, and new Space icons",
    lede: "Cra 1.0.8 opens a tab’s history when you hold the swipe back, brings a new icon picker, imports extensions with their settings, and is stricter about what others can ask of it.",
    summary:
      "Cra 1.0.8 opens a tab’s history when you hold the two-finger swipe back or forward, and Spaces, tabs and groups get a new icon picker. An import from Arc or another Chromium browser now brings your extensions’ settings and more of your sign-ins, a download that’s held back asks if you want to keep it, and formulas stay readable on pages drawn dark. It also closes several security holes that people reported to us privately, so it’s a good one to install soon. Thank you, Ajitem Sahasrabuddhe, Clément Knoderer, Daddio, Feli, gwsbhqt, Jordy Koppen, Luis Kisters, Mike Medved, Nitin Gupta, OwenSalah-sk, Philippe Beaudequin, Satoshi Morita and lasseveenliese, for the pull requests, and everyone who reported a bug.",
    sponsors: [
      { login: "annadotma", name: "annadotma" },
      { login: "dziniroc", name: "dziniroc" },
      { login: "tborychowski", name: "Dziad Borowy" },
      { login: "luisfusim", name: "Luis Alberto Guevara Mendoza" },
      { login: "nel0x", name: "Nicko Hristov" },
    ],
    highlights: [
      {
        title: "Hold a swipe for your history",
        lead: true,
        media: {
          src: "/releases/1.0.8/history-swipe.mp4",
          poster: "/releases/1.0.8/history-swipe.jpg",
          alt: "A held swipe back shows an arrow at the page’s edge, then a list of the pages before it. The list slides down to Tivoli Gardens, and that page opens",
          width: 1520,
          height: 968,
        },
        body: "Swipe back or forward with two fingers and hold it: the tab’s history opens. Slide up or down to a page and let go to open it. A quick swipe works as before. Thank you, Clément Knoderer, for PR #3034, and Smeet Parmar for the idea (Discussion #2773).",
      },
      {
        title: "A new icon picker",
        media: {
          src: "/releases/1.0.8/icon-picker.mp4",
          poster: "/releases/1.0.8/icon-picker.jpg",
          alt: "The icon picker opens under a Space’s name and shows its picture closed, in grey, and open, in colour. A click on Icon and then on a palette, and one on Emoji and then on a face, change the Space’s icon in the sidebar at once",
          width: 1520,
          height: 968,
        },
        items: [
          "Symbols, emoji and your own pictures sit in one picker, for Spaces, tabs, groups and Split Views (PR #3028, Jordy Koppen; PR #3026, Nitin Gupta).",
          "For a Space you see how its picture looks closed and open, and a closed Space’s picture keeps two shades outside the dock too (Discussion #3027, Jordy Koppen).",
          "Normalize space icon sizes, in Settings ▸ Design ▸ Pages, makes your pictures equally big in the row of Spaces. It’s off until you turn it on.",
          "The search field has the keyboard as soon as the picker opens (#3049, julianozen).",
        ],
      },
      {
        title: "Little Window in the Space’s colour",
        media: {
          src: "/releases/1.0.8/little-window-colour.webp",
          alt: "Four Little Windows, each with its bar in the colour of the Space it opens in: Studio, Personal, Weekend and Reading",
          width: 1520,
          height: 968,
        },
        body: "A Little Window can take the colour of the Space it will open in, with its tips and menus. It’s off until you turn it on in Settings ▸ Tabs & Links ▸ Views. Thank you, Abrar Zha, Floyd Haremsa and Stock Value, for Discussion #1806, PR #2212 and #3059.",
      },
      {
        title: "Keep or discard a held download",
        media: {
          src: "/releases/1.0.8/held-download.webp",
          alt: "Downloads in the Library: a zip file marked Insecure download with the buttons Keep and Discard, and an installer marked Dangerous download with Discard",
          width: 1520,
          height: 968,
        },
        body: "When the engine holds a file back, because it came over an insecure connection or looks dangerous, the download says why and offers Keep and Discard. Before, it looked as if it never finished. Two profiles that download at once no longer mix up their files either. Thank you, Ajitem Sahasrabuddhe, for #3051, #3052 and PRs #3053, #3054.",
      },
      {
        title: "Formulas you can read on dark pages",
        media: {
          src: "/releases/1.0.8/dark-formulas.webp",
          alt: "The same Wikipedia article drawn dark in Cra 1.0.7 and 1.0.8: on the left the formulas are black on black, on the right they are white",
          width: 1520,
          height: 968,
        },
        body: "With Dark websites on, larger drawings in dark ink, such as Wikipedia’s formulas and logo, are lightened with the text around them. Drawings with a background of their own keep their colours. Thank you, Arys Aikyn, for #3072.",
      },
      {
        title: "Your extensions come with their settings",
        // no clip: the import reads another browser’s own data
        items: [
          "Extensions imported from Arc or another Chromium browser keep their settings and data (PR #3073, Luis Kisters, asked for by Gilad S.).",
          "Sites that use partitioned cookies stay signed in after an import (PR #3074, Luis Kisters).",
          "Bookmark files with untidy links or coded characters are read right (PRs #3017, #3018, Daddio).",
          "An extension that another app also installs no longer vanishes from the toolbar, the Extensions menu and Settings (#3080, PR #3081, Feli).",
          "A popup opened from the Extensions menu, a shortcut or the command bar keeps its own place (#2434, baptistechretien).",
        ],
      },
      {
        title: "Tighter security",
        // no clip: nothing on screen
        body: "Cra is stricter about what pages, links, extensions and other programs can ask of it, and says more clearly who is asking. Thank you for reporting privately and giving us time to fix it: Farès Khn, Eugene Nesvetaev, Kris Tartari, Moumen Et-taibi, Ajitem Sahasrabuddhe, Greg Barbosa and Stanislav Zhatikov.",
      },
      {
        title: "Ad blocking",
        // no clip: what’s gone from a page
        items: [
          "YouTube no longer notices the ad blocker through a trap it sets for them, which stopped videos for some signed-in accounts (#2667, milind).",
          "A tab restored at launch waits for your saved rules, so its first page is blocked too (PR #3077, Daddio).",
          "If you pick more lists than the engine has room for, the previous set stays whole (PR #3078, Daddio).",
          "EasyList Cookie List brings its companion rules, so more cookie notices go (PR #3079, Daddio).",
        ],
      },
      {
        title: "Command bar and new tabs",
        // no clip: addresses that open where they should
        items: [
          "A one-word host with a port, such as openwrt:8080, opens instead of being searched (#3039, Hanzo), and so does localhost in capitals (#3082, PR #3085, Philippe Beaudequin).",
          "Type chrome://newtab for Cra’s home page, whatever your New Tab opens (Discussion #1653, Aspenbw).",
          "An address or a site card on the Home Page follows Air Traffic Control (#3024, EzraNz).",
          "Copy URL as Markdown keeps an address with a lone parenthesis whole (PR #3019, Daddio).",
        ],
      },
      {
        title: "Windows, sidebar and Spaces",
        // no clip: fixes that each take a setup to show
        items: [
          "The red, yellow and green buttons work again in a window that fills the screen (#3030, Falchion; #3071, Filip Mrázek).",
          "A page no longer turns white when you come back to its desktop (#3040, PR #3044, Mike Medved, with Ajitem Sahasrabuddhe).",
          "On dark themes the Liquid Glass sidebar buttons are as light as the address field, and full screen keeps the sidebar button and Reload (#3056, baptistechretien).",
          "With Corners turned up, a closed group is round instead of pointed, and the row at the bottom follows the slider (#3076, apnonis).",
          "A Split View favorite’s menu has the same order as other favorites’ (PR #3057, Nitin Gupta), and a copied pane stays in its tab container (PR #3016, Daddio).",
          "Favorites on clear glass have their shadow from launch (#3007, Clément Knoderer), and the floating sidebar’s shadow fades again as it docks.",
          "While a Space is locked, links from other apps for it open in a Little Window, and the update card’s links and a Little Window moving into it ask you to unlock it first (#2850, PR #3047, Ajitem Sahasrabuddhe).",
          "The text cursor no longer goes missing in a Little Window after you click back to it from another app (#3060, 0xfyn).",
          "The line under the address says “Translating…” while a page is being translated (#2991, Abhishek Kanani).",
          "A pop-up that a Peek opens can close itself (#3020, Tyas Lambrechts).",
        ],
      },
      {
        title: "Picture in Picture and playing media",
        // no clip: a floating video over other apps
        items: [
          "The video stays out when a link from another app opens in a Little Window (#3025, EzraNz).",
          "Minimise and Close leave you in the app you were in (#3031, Abrar Zha).",
          "In Safari’s engine it opens again for the next episode (#2210, PR #3063, Daddio), and the sidebar’s Pause stops Spotify after you left its tab (#3037, EzraNz).",
        ],
      },
      {
        title: "Developers and agents",
        // no clip: tools and connections
        items: [
          "DevTools in a window of their own open where you left them, at your size (PR #3033, Mike Medved), and the red button closes them (#3061, PR #3062, gwsbhqt).",
          "A live folder for GitHub Enterprise: your pull requests and reviews from your company’s own server (Discussion #1591, Ellen and Ajitem Sahasrabuddhe).",
          "When an agent reads one tab several times at once, the reads wait their turn instead of failing (#3065, WesleyBLDC).",
        ],
      },
      {
        title: "Fewer freezes and crashes",
        // no clip: nothing on screen
        items: [
          "A display that reports a broken refresh rate no longer freezes Cra (#3048, RoccoSu).",
          "Quitting right after an update has downloaded no longer crashes a helper.",
          "A damaged sidebar comes back from its backup also when Cra starts without a Dock icon (PR #3046, OwenSalah-sk).",
          "A crash report you share now includes how much memory Cra was using.",
        ],
      },
      {
        title: "Languages and engine",
        media: {
          src: "/releases/1.0.8/languages.webp",
          alt: "The new icon picker in Japanese on the left and in Simplified Chinese on the right",
          width: 1520,
          height: 968,
        },
        body: "Japanese (PRs #3022, #3058, Satoshi Morita) and Simplified Chinese (PR #3050, OwenSalah-sk) have the new icon picker, and many lines are reworded. The very newest texts show in English until they’re translated. German has grown (PR #3035, lasseveenliese) and shows once it’s nearly complete. The engine is 159.0.8154.113-44, with every security fix Chrome stable has shipped.",
      },
    ],
    changes: {
      added: [
        "Hold a Back or Forward swipe to open the tab’s history (PR #3034)",
        "A new icon picker for Spaces, tabs, groups and Split Views (PR #3028)",
        "Little Window in the Space’s colour (Discussion #1806)",
        "Keep and Discard on a held download (#3051)",
        "A live folder for GitHub Enterprise (Discussion #1591)",
        "Normalize space icon sizes (Discussion #3027)",
      ],
      changed: [
        "Imported extensions keep their settings and data (PR #3073)",
        "Large dark drawings are lightened on pages drawn dark (#3072)",
        "chrome://newtab opens Cra’s home page (Discussion #1653)",
        "Stricter about what pages, links, extensions and other programs can ask",
        "Engine 159.0.8154.113-44",
      ],
      fixed: [
        "The window buttons did nothing in a window that fills the screen (#3030)",
        "YouTube noticed the ad blocker (#2667)",
        "A page turned white on coming back to its desktop (#3040)",
        "Two profiles’ downloads were mixed up (#3052)",
        "A display with a broken refresh rate froze Cra (#3048)",
      ],
    },
  },
  {
    version: "1.0.7",
    date: "2026-12-28",
    title: "Locked Spaces, and over a hundred fixes",
    lede: "Cra 1.0.7 locks a Space behind Touch ID, keeps a translated page translated as it changes, makes Picture in Picture quicker, and fixes what you reported since 1.0.5.",
    summary:
      "Cra 1.0.7 can lock a Space behind Touch ID or your Mac’s password. A translated page stays translated as it changes, Picture in Picture is there the moment you leave the tab, and a tab container’s extensions rest when it has no page open. The command bar can leave out sites you pick, Air Traffic Control takes several addresses in one rule, and pinned extensions can be dragged into order. Damaged settings and a damaged sidebar come back from their backups, and an automatic update no longer restarts Cra while a page is still transferring a file. Thank you, Ajitem Sahasrabuddhe, Ben Kitia, Clément Knoderer, gwsbhqt, golfettina, Toni Biočić, Abner Shang, Dorian Breuillard, Yaman Devrim, Satoshi Morita, DaddioTime, Paolo Insogna and everyone else who sent a pull request or a report.",
    sponsors: [
      { login: "petar-xyz", name: "petar.xyz" },
      { login: "digisavvy", name: "Alex Vasquez" },
      { login: "tavlean", name: "Tavlean" },
      { login: "wenhaiz", name: "wenhaiz" },
      { login: "xuscrus", name: "Jesus Cruz" },
    ],
    highlights: [
      {
        title: "Lock a Space",
        lead: true,
        media: {
          src: "/releases/1.0.7/lock-space.mp4",
          poster: "/releases/1.0.7/lock-space.jpg",
          alt: "A dialog asks to lock the Studio Space. A click on Lock Space hides its favorites, tabs and page behind a lock, and a click on Unlock in the sidebar brings them all back.",
          width: 1520,
          height: 968,
        },
        items: [
          "Lock a Space behind Touch ID or your Mac’s password, from its menu, the command bar or ⌃⌘L. Its tabs stay out of the sidebar, ⌘T, the tab switcher, the Library, previews and agents until you unlock it (Discussion #929, Yusril Muttaqien and Evert van Brussel, PR #2820, Ajitem Sahasrabuddhe).",
          "New tabs, Paste and Go, Instant Links and other commands that open a page in a locked Space ask you to unlock it first (#2850, PR #2868, Ajitem Sahasrabuddhe).",
          "A lock hides tabs, it doesn’t encrypt them: pages you visited still show in History and in suggestions.",
        ],
      },
      {
        title: "Pinned extensions in your order",
        media: {
          src: "/releases/1.0.7/extension-order.mp4",
          poster: "/releases/1.0.7/extension-order.jpg",
          alt: "In the toolbar, the pointer drags the first of five pinned extensions to the fourth place and the last one to the front, and the others slide aside to make room",
          width: 1520,
          height: 968,
        },
        body: "Drag a pinned extension to another place and the others move aside. The keys ⌥← and ⌥→ move it too. Thank you, Vivian Tran and golfettina, for Discussion #1836 and PR #2860.",
      },
      {
        title: "A smoother artwork player",
        media: {
          src: "/releases/1.0.7/artwork-player.mp4",
          poster: "/releases/1.0.7/artwork-player.jpg",
          alt: "The pointer rests on the player at the bottom of the sidebar, which opens with the song’s cover, its clock and centred buttons. A click on Next plays the next song with its own cover, and the player folds again",
          width: 1520,
          height: 968,
        },
        body: "The artwork player opens as the plain one does, has its buttons in the middle, and stays when a site moves on to its next song. Thank you, Aviral katiyar, for #2878.",
      },
      {
        title: "Liquid Glass on the sidebar’s buttons",
        media: {
          src: "/releases/1.0.7/glass-buttons.mp4",
          poster: "/releases/1.0.7/glass-buttons.jpg",
          alt: "A click in Settings turns on Liquid Glass sidebar buttons. Settings closes, and the sidebar’s back and reload buttons, Library, the row of Spaces and the plus sit on glass",
          width: 1520,
          height: 968,
        },
        body: "Back, forward, reload, Library and the row of Spaces can be Liquid Glass too. It’s off until you turn it on in Settings ▸ Design ▸ Sidebar, with Liquid Glass sidebar controls on. Thank you, Clément Knoderer, for Discussion #2900 and PR #2945.",
      },
      {
        title: "Dialogs in the Space’s colour",
        media: {
          src: "/releases/1.0.7/dialog-colours.webp",
          alt: "The same dialog, Quit Cra?, in four Spaces: navy in Studio, purple in Personal, green in Weekend and amber in Reading",
          width: 1520,
          height: 968,
        },
        body: "Cra’s dialogs can take the colour of the Space you’re in. It’s off until you turn it on in Settings ▸ Design ▸ Command Bar. Thank you, Abrar Zha, for Discussion #1571.",
      },
      {
        title: "Several addresses in one rule",
        media: {
          src: "/releases/1.0.7/traffic-rule.webp",
          alt: "Air Traffic Control in Settings: one rule opens github.com, linear.app and figma.com in the Studio Space, and a second opens airbnb.com and booking.com in Weekend",
          width: 1520,
          height: 968,
        },
        body: "One Air Traffic Control rule can now send several addresses to the same Space. Thank you, Paolo Insogna, for #2648 and PR #2726.",
      },
      {
        title: "Picture in Picture",
        // no clip: a floating video over other apps and Spaces
        items: [
          "The video is there at once as you leave its tab, without a fade (#2889, haoming-li-ling).",
          "A dragged corner follows the pointer, and the controls stay on the video (#2894, ye).",
          "With “tuck away” on, two fingers can push it past the screen’s edge too, and it keeps its size there when the video’s quality or shape changes (#2680, dopamine-se; #534, kcussiefil, PR #2965, Ethan Dreiz).",
          "Full screen works on YouTube right after Back to Tab, also when you had switched desktops (#2585, Seyfullah Zekrullah, PR #2926, Louis Dupont).",
          "Clicking the video leaves the app you’re in where it is, in Stage Manager and beside a full-screen app (#2888, SARRAF).",
          "A video can keep playing in its tab when you minimise the window: Settings ▸ Tabs & Links ▸ Behavior ▸ Videos (PR #2863, Leon).",
        ],
      },
      {
        title: "Translated pages",
        // no clip: the translation comes from Apple’s own languages, which each Mac downloads
        items: [
          "Text that loads later and the next article on the same page are translated too, and what’s on the screen comes first (#2991, Abhishek Kanani).",
          "The right-click menu of a translated page offers Use Original (#2895, ye).",
        ],
      },
      {
        title: "Command bar and links",
        // no clip: rows that are no longer there
        items: [
          "Never Suggest, in Site Controls ▸ More, keeps a site out of the command bar; Settings ▸ Design ▸ Command Bar lists the sites you left out (Discussion #1550, PR #2984, golfettina).",
          "Addresses that only sent you on, and pages that answered with an error, are no longer suggested, and an edited address lists the other pages it begins (#2928, #2927, Gilad S.).",
          "Return opens the one-word host the bar completed, and .local and .lan addresses open over HTTP (#2957, #2958, Hanzo).",
          "An archived tab picked in ⌘T follows your Air Traffic Control rules (#2320, Gilad S.).",
          "Copy URL and Copy Link paste as a link where an app asks for one (PR #2767, Ben Kitia).",
          "Tab searches the site the bar completed to, and site search suggests past searches from the right site (PR #2844, gwsbhqt; PRs #2948, #2949, #2986, DaddioTime).",
          "Double-click one part of an address to select just that part (PR #3014, Clément Knoderer).",
          "On Liquid Glass the bar stays dark over a white page, and its text cursor stands out (#2433, #3004, baptistechretien).",
          "The first letter answers faster on large profiles, and Instant Links open more of Google’s results (PR #2950, Clément Knoderer; PR #2964, Ben Kitia).",
        ],
      },
      {
        title: "Sidebar and Spaces",
        // no clip: small shapes and fixes
        items: [
          "Corners reaches the Space’s name, New Tab, open folders and the small buttons, and the Site Control Center’s greys are Arc’s (#2923, #2918, apnonis).",
          "An incognito window is Arc’s plain near-black, and the recording dot looks and pulses as Arc’s (#1702, dhruvsheth10, PRs #2930, #2929, Luis Kisters).",
          "The line above the Space icons goes when the list fits (#2839, Nik), and Favorites take clicks after an interrupted swipe (PR #2535, Ömer Balkan).",
          "A favorite that is a Split View can have its own icon (PR #2911, Nitin Gupta), and a picture as a Space’s icon tints itself (PR #2014, Jordy Koppen).",
          "The Documents live folder shows what you opened in the last 30 days, with an icon you can see (#1918, Nik).",
          "An extension’s tab group stays one group after a relaunch, and ⇧⌘T brings it back (PRs #2869, #2875, #2877, #2883, Toni Biočić).",
          "A see-through Space with three colours, or a light theme from Arc, keeps its colours (#2979, Aldey Wahyu Putra; #2944, Tracey on Discord).",
          "Cards in Library ▸ Spaces are readable while the sidebar follows the page (PR #2874, Satoshi Morita), and the sidebar’s top buttons line up (PR #2893, Clément Knoderer).",
          "New panes and Little Windows open in the Space’s default container, and a duplicated group keeps its containers (#2942, YamauchiT; PR #2829, gwsbhqt).",
          "Rename or remove a tab in the iPhone app’s Spaces and your Mac follows (#2866, Dziad Borowy).",
          "The find bar stays on its match when you come back to a tab (kochurshak on Reddit), and the Home Page names the version you run (#2943, nvestor on Discord).",
        ],
      },
      {
        title: "Extensions and live folders",
        // no clip: needs extensions of one’s own to show
        items: [
          "An extension you’re building can reload by itself when you save a file (Discussion #2885, PR #2886, gwsbhqt).",
          "Extensions see your tabs in the sidebar’s order, so Vimium C’s J and K go where Next Tab does (#2862, ye).",
          "Add a newer ZIP to update a live folder plugin; its folders and settings stay (PR #2913, Tats Shibata), and one you removed no longer stays in Settings (#2933, PR #2936, Dorian Breuillard).",
          "History an extension deletes leaves the command bar too (#2934, PR #2946, Dorian Breuillard).",
          "GitLab live folders recognise more merge request links (PR #2806, gwsbhqt), and uBlock Origin stays out of a profile you unchecked and updates only from its own releases (PR #2966, Ben Kitia; PR #2786, gwsbhqt).",
          "Settings pages wear Cra’s own mark (#2865, babblebykev).",
        ],
      },
      {
        title: "Your data is safer",
        // no clip: only shows when a file is damaged
        items: [
          "If the sidebar’s file can’t be read, Cra offers its last backup, and damaged settings, shortcuts and Boosts come back from theirs (PR #2794, Clément Knoderer; #2938, PR #2941, Dorian Breuillard).",
          "An automatic update waits while a page is still transferring a file (#2909, Birol Sevim).",
          "Every split pane gets its latest text back after quitting (PR #2902, Abner Shang).",
          "iCloud Sync keeps the newer sidebar when a copy is only half written, and folders moved on two Macs no longer vanish (PRs #2830, #2834, #2837, gwsbhqt).",
          "Moving saved passwords and cookies to the Keychain key is safer when a step fails midway (PR #2835, gwsbhqt).",
          "Delete browsing data clears only the profile you’re in, and Export Data leaves out locked and incognito Spaces (PR #2847, gwsbhqt).",
        ],
      },
      {
        title: "Windows and macOS 27",
        // no clip: Mission Control, Stage Manager and other apps
        items: [
          "A click on the window’s edge puts the window in use, and the command bar closes with a click again (#2848, #2849, Abrar Zha).",
          "A window closed in full screen closes at once on macOS 27, and its shadow no longer stays behind in Mission Control (#2813, #2810, EzraNz).",
          "The shadow comes out of Stage Manager’s strip with the window (#2887, carlopotato-cmyk), and stays aligned when you drag a window out of Fill (PRs #2906, #2914, Abner Shang).",
          "A double-click on the toolbar’s split button no longer closes the tab (PR #2925, Abner Shang).",
          "The print preview a page opens takes its size from the page, no longer always 455 points high (#3008, homeassistant14).",
          "Shortcuts you set win over another command’s default, and the bar for verification codes can be turned off (PR #2959, Sado4; #2564, Trieu Vi Le, PR #2980, Sado4).",
          "Long names in Settings show whole, and its errors are readable in Dark (PRs #2871, #2872, Clément Knoderer; Satoshi Morita).",
        ],
      },
      {
        title: "Pages",
        // no clip: fixes that each take a setup to show
        items: [
          "Block lists with cookie rules no longer crash the network process and leave pages hanging (#2995, PRs #2994, #2997, gwsbhqt).",
          "YouTube’s check for ad blockers finds one thing less to complain about (#2667, milind).",
          "With a site paused in the ad blocker, the other sites keep all their rules at launch (#2932, PR #2937, Dorian Breuillard).",
          "A middle click opens the link behind the page in Safari’s engine and in Reader too (#2890, piotr).",
          "Dark Website works on international and IPv6 addresses, Notify Me reads more prices, and calendar previews keep every event (PRs #2838, #2792, #2852, #2853, #2788, gwsbhqt).",
          "Ask on Page finds quotes with emoji and accents, resetting translated sites covers tab containers, shortened tab titles follow the text size, and a live calendar no longer gets stuck on a stalled read (PRs #2836, #2855, #2833, #2846, gwsbhqt).",
          "Safari’s engine keeps its newest ad rules after a clean-up (PR #2832, gwsbhqt).",
          "A password from a Peek isn’t lost when the window shows a sheet, and Tidy Tabs and Tidy Downloads name things right (PRs #2854, #2804, #2845, gwsbhqt).",
        ],
      },
      {
        title: "Less memory and power, fewer crashes",
        // no clip: nothing on screen
        items: [
          "A tab container’s extensions rest after five minutes without a page, and are back before its next one. Until then they don’t sync or notify (#3000, fairrog).",
          "Pages stop drawing while the display sleeps on macOS 27, and the player stops checking what’s playing while the sidebar is hidden (PRs #2954, #2961, #2963, Yaman Devrim).",
          "Power saving mode draws windows without blur, which a playing page made macOS redo for every frame (#2955, Dmitrii).",
          "Cra wakes your Mac less while idle, and quitting, importing, the Library, big sidebars and pages with many elements take less work (PR #2982, Zingzy; PRs #2797, #2951, #2952, Clément Knoderer; PRs #2912, #2915, #2922, #2970, Ben Kitia).",
          "Typing with the Doubao input method no longer closes Cra (#2976, fangyuan99).",
          "Four more crashes fixed: a crafted web address, folders that loop in an import from Phi, a Peek opening over a window in the Dock, and Customize on Chrome’s New Tab page. An import from Zen no longer hangs on such folders (PRs #2784, #2831, #2825, gwsbhqt).",
        ],
      },
      {
        title: "Agents",
        // no clip: nothing on screen
        items: [
          "Agents stay connected through an update, and quiet ones give their places back when Cra is nearly full (#2903; PR #2823, Louis Dupont).",
          "An agent can wait for a download, a dialog, a console message or a response (Hazem on X).",
          "They can fill fields drawn clear over the text you see, as in Meta’s post scheduler (#2939, PR #2940, Dorian Breuillard and yooness).",
          "Page snapshots say what is read-only, invalid or pressed, replies are smaller and faster, and many edge cases are fixed (PRs #2769, #2790, #2791, #2796, #2802, #2821, #2822, #2824, #2826 to #2828, #2841 to #2843, #2856, #2861, gwsbhqt; PRs #2905, #2971, Ben Kitia).",
        ],
      },
      {
        title: "Languages and engine",
        body: "Japanese keeps up with everything new (PRs #2840, #2921, #2924, #2983, #2985, #2987, #3002, #3005, Satoshi Morita), and so do both Chinese (PR #2880, gwsbhqt; PR #2990, OwenSalah-sk), and French reads better (PRs #2857, #2873, #2993, Clément Knoderer). Settings search finds more in every language (PRs #2881, #2882, gwsbhqt). German (PR #2956, lasseveenliese) and Thai (PRs #2851, #2992, BrThanasak) have begun and show once they’re nearly complete. The engine is 159.0.8154.113-39, with every security fix Chrome stable has shipped.",
        // no clip: texts and an engine build
      },
    ],
    changes: {
      added: [
        "Lock a Space behind Touch ID or your Mac’s password (PR #2820)",
        "Several addresses in one Air Traffic Control rule (#2648)",
        "Never Suggest a site in the command bar (PR #2984)",
        "Drag pinned extensions into order (PR #2860)",
        "Update a live folder plugin with a newer ZIP (PR #2913)",
        "Auto-reload for an extension you’re building (PR #2886)",
        "Liquid Glass on the sidebar’s buttons (PR #2945)",
        "Dialogs in the Space’s colour (Discussion #1571)",
      ],
      changed: [
        "A translated page stays translated as it changes (#2991)",
        "Picture in Picture shows without a fade (#2889)",
        "A tab container’s extensions rest when it has no page (#3000)",
        "Power saving mode draws windows without blur (#2955)",
        "Engine 159.0.8154.113-39",
      ],
      fixed: [
        "Cookie rules in block lists crashed the network process (#2995)",
        "Typing with some input methods closed Cra (#2976)",
        "An automatic update restarted Cra over a transfer (#2909)",
        "Full screen refused after Back to Tab (#2585)",
        "Settings lost when their file was damaged (#2938)",
      ],
    },
  },
  {
    version: "1.0.6",
    date: "2026-12-26",
    patchOf: "1.0.5",
    title: "The sidebar’s blur stays",
    lede: "Cra 1.0.6 fixes the sidebar losing its blur after you switched spaces, which let you read the window behind it.",
    summary: "Cra 1.0.6 fixes the sidebar losing its blur after you switched spaces, which let you read the window behind it. Everything else is as in 1.0.5.",
    highlights: [
      {
        title: "The blur stays when you switch spaces",
        // no clip: a bug fix, and the sidebar looks as it always should
        body: "After a swipe from a space with a solid gradient back to a see-through one, the sidebar stopped blurring, and text in the window behind it showed sharp. The blur now stays.",
      },
    ],
    changes: {
      added: [],
      changed: [],
      fixed: ["The sidebar keeps its blur after a switch from a space with a solid gradient to a see-through one"],
    },
  },
  {
    version: "1.0.5",
    date: "2026-12-26",
    title: "French, Japanese and Ukrainian, and hundreds of fixes",
    lede: "Cra 1.0.5 speaks French, Japanese and Ukrainian, lists every command in the command bar, brings your Boosts over from Arc, and fixes what you reported since 1.0.4.",
    summary:
      "Cra 1.0.5 speaks French, Japanese and Ukrainian, and you can pick its language in Settings. The command bar lists every command, folders open when you hold a tab over them, and importing from Arc brings your Boosts. Picture in Picture can tuck away at the screen’s edge, Mission Control on macOS 27 brings the window you pick to the front, and four crashes are fixed. Thank you to everyone who translated, reported and sent pull requests, and to Tofu-Water-Drinker for reviewing so many of them.",
    sponsors: [
      { login: "stevecharvet", name: "stevecharvet" },
      { login: "theDanielJLewis", name: "Daniel J. Lewis" },
      { login: "terhorstj", name: "John Terhorst" },
      { login: "cryptofish7", name: "cryptofish7" },
      { login: "janniebun", name: "Jannes Strydom" },
      { login: "advaith-unnikrishnan", name: "Advaith U" },
      { login: "eltyBelgium", name: "Tyas Lambrechts" },
      { login: "Kawaiiosaurus", name: "Kawaiiosaurus" },
      { login: "lauraboylan", name: "lauraboylan" },
      { login: "nailuoGG", name: "James L." },
      { login: "tonyaengst", name: "tonyaengst" },
    ],
    highlights: [
      {
        title: "French, Japanese and Ukrainian",
        lead: true,
        media: {
          src: "/releases/1.0.5/languages.mp4",
          poster: "/releases/1.0.5/languages.jpg",
          alt: "Cra in French: a right-click on a pinned tab opens its menu in French, with Copier le lien, Partager and Dupliquer, and the pointer moves down it",
          width: 1520,
          height: 968,
        },
        items: [
          "Cra’s own menus, settings and dialogs are in French (PRs #2602, #2605, #2607, #2611, #2628, #2755, Clément Knoderer, read through by Baptoo and Edouard Bernard), Japanese (PRs #2599, #2600, #2610, #2634, #2642, #2654, #2656, #2686, #2708, #2709, #2756, #2763, Satoshi Morita) and Ukrainian (PRs #2655, #2659, Serhii Tuniehov).",
          "Settings ▸ General ▸ Language picks another language than your Mac’s (#2539, Birol Sevim).",
          "Turkish, Russian and both Chinese are complete again (#2504, PRs #2497, #2501, #2506, #2649, Yaman Devrim; PRs #2508, #2547, timido22; PR #2682, OwenSalah-sk; PRs #2503, #2515, #2518, #2683, gwsbhqt; #2695, Daring).",
          "Cra’s rows in the page’s right-click menu follow Cra’s language, and buttons and menus make room for longer words (#2608, PRs #2604, #2612 to #2615, #2618, #2624, #2759, #2761, Clément Knoderer; PR #2548, timido22).",
          "On a French Mac, Tidy Tabs, Tidy Downloads and Notify Me write good French, and Instant Links understands it (PRs #2603, #2617, #2619, #2620, Clément Knoderer).",
        ],
      },
      {
        title: "Every command in the command bar",
        media: {
          src: "/releases/1.0.5/actions.mp4",
          poster: "/releases/1.0.5/actions.jpg",
          alt: "⌘T opens the command bar, Tab turns it into Actions, and ↓ goes through New Window, Blank Window and New Incognito Window and scrolls on through the rest",
          width: 1520,
          height: 968,
        },
        items: [
          "Tab on the empty bar lists every command, five in view and the rest a scroll away, and commands answer to Arc’s other words for them (#2588, #2590, cysazi).",
          "“Pin to” finds a folder by any word of its name, also with a slip in it (#2798, softwarefollower).",
          "It stays open while the window is resized and when a clipboard history or launcher opens over it (#2747, Abrar Zha; #2793, softwarefollower).",
          "A past search on a site completes what you type in its site search, as in Arc (#2478, achjqz).",
          "Built-in site shortcuts can be changed, such as amazon to amazon.de (Discussion #2190, wimmer190074, PR #2552, Myron), and one you remove no longer takes Tab (#2563, PR #2572, Omar Abouelleil).",
          "A page you delete in History leaves the command bar too (PR #2627, Toni Biočić), and the ✕ on a Home Page suggestion removes it again (#2812, EzraNz).",
          "Deleting a visited page from the command bar keeps the Space’s folder row (PR #2621, nematatu), and an address such as 127.0.0.1:8080?q=1 opens instead of searching (PR #2757, gwsbhqt).",
          "A deleted Space’s archived tabs stay on their own profile (#2811, EzraNz).",
          "Suggestions come faster, JavaScript Quick Actions answer sooner, and quick Tab and Esc no longer shrink the bar (PRs #2689, #2692, #2707, Shirish Pothi; PR #2698, Abner Shang).",
          "The selected row stands out on Liquid Glass in a black Space (#2433, baptistechretien).",
        ],
      },
      {
        title: "Tabs, folders and Spaces",
        media: {
          src: "/releases/1.0.5/folder.mp4",
          poster: "/releases/1.0.5/folder.jpg",
          alt: "A dragged tab rests on the closed Reading list folder, which opens and shows its two tabs, and a line marks where the dragged tab would land",
          width: 1520,
          height: 968,
        },
        items: [
          "Hold a dragged tab, file or link still on a closed folder or group and it opens, as in the Finder (PR #2629, Toni Biočić).",
          "A pinned folder’s menu has Open All in New Tabs, which opens its pages in Today and leaves the pins as they are (#2420, PR #2493, Paolo Insogna).",
          "New Folder takes the tabs you picked (#2516, PR #2517, Jannes Strydom).",
          "With “Create Today headers manually” on, a single tab can have a header too (#2526, PR #2606, Paolo Insogna).",
          "In the tab switcher, ⌃W closes the highlighted tab and the others slide into place, as in Arc (#2473, Justin Dwyer).",
          "Tidy Tabs names a new group after the tabs in it (#2167, Anvith Reddy Nagulapally).",
          "File ▸ Close Group closes the open tab’s group, and ⇧⌘T brings it back (PR #2533, Toni Biočić).",
          "⌥-click a favorite to open it in Split View (PR #2734, brendanbaronebills-cmyk), and middle-click Reload to duplicate the tab (PR #2519, flaviengdc).",
          "Dragging a split pane by its bar no longer drags the window (#2711, Aldey Wahyu Putra, PR #2716, Tofu-Water-Drinker), and a double-click on a divider evens the two panes beside it (PR #2554, Ethan Dreiz).",
          "⇧⌘↑ and ⇧⌘↓ open a pane on pages that keep the arrow keys, such as YouTube Shorts (#2807, carlopotato-cmyk).",
          "Fade tabs that aren’t loaded fades a split’s panes too (#2549, milind), and a duplicated tab is next in ⌃Tab (#2575, Justin Dwyer).",
          "A tab picked in ⌘T with the Library open shows in the sidebar, and a dragged tab stops at the first and last Space (PRs #2626, #2630, #2580, Toni Biočić).",
          "A tab’s Peek icon stays put on hover, and a coloured folder’s name stays readable (PR #2677, golfettina; PR #2632, Toni Biočić).",
          "The selected tab’s glow goes on behind the Space’s name (#2102, milind), and an open favorite keeps its monochrome look on glass during ⌘T (#2704, dopamine-se).",
          "Site Control Center closes when you switch tabs, and a button’s tooltip points at its button and its key caps move softly, as in Arc (#2565, #1815, #2156, Gilad S.).",
          "“Fit more in a narrow sidebar” leaves a wide sidebar as it was (PR #2592, Toni Biočić), the mini player’s buttons line up, and the address bar’s magnifier fades between Spaces (PRs #2764, #2766, Clément Knoderer).",
          "An extension’s tab group follows what you change in the sidebar and shows the extension’s icon (#2622, PRs #2671, #2631, Toni Biočić).",
          "Routes in Air Traffic Control can be dragged into order (PR #2529, Robert Jandow).",
          "Change Space Icon… stays open so you can try several (#2320, Gilad S.), and symbols keep their cut-out details (PR #2760, Ben Kitia).",
        ],
      },
      {
        title: "New settings, off until you turn them on",
        // The video in the clip is ESO's footage of the Sun (Wikimedia Commons, CC BY 4.0), credited in its alt.
        media: {
          src: "/releases/1.0.5/pip-tuck.mp4",
          poster: "/releases/1.0.5/pip-tuck.jpg",
          alt: "A video of the Sun plays in Picture in Picture over crabrowser.app; it is dragged past the screen’s right edge and tucks away there but for a strip, and a click on the strip brings it back where it was, the same size. Video: ESO, CC BY 4.0",
          width: 1520,
          height: 968,
        },
        items: [
          "Picture in Picture can tuck away at the screen’s edge, with a strip to bring it back (#2680, dopamine-se; #534, kcussiefil).",
          "A click on a pinned tab can open a copy in Today, so the pin stays as it is: Settings ▸ Tabs & Links ▸ Behavior ▸ Open pinned tabs in Today (#2420, PR #2493, Paolo Insogna).",
          "Dragged-out windows can show your Favorites (#2589, Trieu Vi Le).",
          "Documents, a live folder, can list the Notion pages you opened lately (#1918, Nik).",
        ],
      },
      {
        title: "The sidebar player takes the cover’s colours",
        media: {
          src: "/releases/1.0.5/player-colours.mp4",
          poster: "/releases/1.0.5/player-colours.jpg",
          alt: "Music plays in a tab in the background; the pointer opens the player at the bottom of the sidebar, which takes a peach tint from the cover, and each click on Next turns it teal and then green with the next cover",
          width: 1520,
          height: 968,
        },
        items: [
          "The open sidebar player can take the cover art’s colours: Settings ▸ Design ▸ Sidebar ▸ Artwork gradient, off until you turn it on (Discussion #1669, nooxiano, PR #2338, Dom Bavetta).",
        ],
      },
      {
        title: "Arcade and Landscape",
        media: {
          src: "/releases/1.0.5/app-icons.mp4",
          poster: "/releases/1.0.5/app-icons.jpg",
          alt: "Settings ▸ Design ▸ App icon with Segments as the current icon; Arcade and then Landscape are picked in the Ready-made row, and the preview and its name follow each click",
          width: 1520,
          height: 968,
        },
        items: [
          "Two more app icons, Arcade and Landscape, in Settings ▸ Design ▸ App icon (#2511, Michael Vogtherr).",
        ],
      },
      {
        title: "Boosts, Easels, Capture and Reader",
        // no clip: each takes a setup to show
        items: [
          "Importing from Arc brings your Boosts; those with JavaScript come switched off (#1858, nocedias, PR #2643, Myron).",
          "Boosts that use Zap or come from Arc can be shared by link, and a page can’t switch off your zaps (PRs #2787, #2801, gwsbhqt).",
          "Edit Boost… is first in a Boost’s menu in the Library (Discussion #2358, Luis Kisters, PR #2646, Myron).",
          "A Boost’s title takes clicks over its whole width (PR #2616, Clément Knoderer).",
          "On a capture, a circle or rectangle can be an outline, and the shape under the pointer is marked (#2154, Gilad S.), and the bar of colours stays inside the picture (#2710, Michisato, PR #2712, Tofu-Water-Drinker).",
          "Adding a picture to an Easel no longer freezes the window (PR #2691, Shirish Pothi).",
          "Reader’s themes show their names, and a new text size keeps your place (PR #2595, Shirish Pothi).",
          "A long translation of selected text scrolls and can be copied (#2514, Nitin Gupta).",
          "Translating from a language your Mac has to download first works (#2524, Matthew R. M.), and Ask on Page reads more of a long page (PR #2538, Myron).",
        ],
      },
      {
        title: "Ad blocking and Dark websites",
        // no clip: nothing to see but the page
        items: [
          "Onboarding asks for Standard or Strict ad blocking instead of naming two lists, and videos the old AdAway list blocked play again (#2694, Syafa Adena).",
          "YouTube’s check for ad blockers, which some signed-in accounts get, should no longer find Cra’s (#2667, milind).",
          "In Safari’s engine, ads in Prime Video’s streams are jumped over; tell us if one still plays (PR #2676, Advait Thakur).",
          "A full-page ad no longer takes a ⌘-click on a link (#2724, Paolo Insogna).",
          "Facebook’s ad rules cost far less work (#2490, MaiAditya), and your own block lists keep lines that end in a note (PR #2771, gwsbhqt).",
          "Filter lists load many times faster (PRs #2696, #2722, #2733, #2735, #2737, #2740, Tofu-Water-Drinker).",
          "LinkedIn and pages like it no longer flash with Dark websites on, and Gmail keeps its look as a mail scrolls (#2326, VnctMgnr).",
          "See-through frames on a dark page stay see-through (#2541, Bengerthelorf).",
        ],
      },
      {
        title: "Windows and macOS 27",
        // no clip: Mission Control, Stage Manager and other apps
        items: [
          "A window picked in Mission Control comes to the front at once, and a click in Stage Manager’s strip works the first time (#2596, FernanII, Ammiel Yawson and Abrar Zha; #2701, Yugurt02; #2808, carlopotato-cmyk).",
          "The window’s shadow comes and goes with the window, and matches macOS’s in Light (#2673, Abrar Zha; #2688, 在虎, PRs #2661, #2669, Abner Shang; #2810, EzraNz), and the page no longer ripples as Mission Control closes on macOS 15 (#2495, Judah).",
          "The red close button works over its whole height (#2507, ivan-vod).",
          "A full-screen window comes back full screen after a restart (#2587, Seyfullah Zekrullah).",
          "Full screen works after Picture in Picture, and ⌘` changes window while a video floats (#2585, Seyfullah Zekrullah; #2530, Matthew R. M.).",
          "The floating sidebar over a Peek takes your clicks (#2594, edte), and links from other apps stay on your desktop (#1930, YashashGaurav).",
          "Closing a Little Window goes back to the app that opened it (#2570, PR #2573, Yaman Devrim).",
          "The Settings window can be dragged taller, “/” opens its search, and Clear… takes clicks again (Discussion #2138, barish, PR #2553, Myron; #2568, PR #2569, Yaman Devrim; #2650, Edouard Bernard).",
          "Settings opens without a ring around its search button (#2522, milind, PR #2697, Tofu-Water-Drinker), and its shortcut search finds Esc and Forward Delete (PR #2774, gwsbhqt).",
          "⌘W closes the Task Manager and not the tab behind it (#2571, PR #2574, Yaman Devrim), and ⌥⌘N’s card follows View ▸ Appearance (PR #2685, Abner Shang).",
          "The update window opens over the browser window (PR #2749, Nitin Gupta).",
        ],
      },
      {
        title: "Pages and extensions",
        // no clip: fixes that each take a setup to show
        items: [
          "Picture in Picture shows the video’s subtitles (PR #2512, Advait Thakur).",
          "Sharing your screen with its sound, as in Google Meet: macOS can now ask to let Cra record the Mac’s audio (#2586, Seyfullah Zekrullah).",
          "A page that fades in shows at once, not four seconds later (#2818, haoming-li-ling).",
          "Space on Netflix no longer also plays the Mac’s alert sound (#2809, EzraNz).",
          "A link opened in a Peek, a Little Window or Split View turns the visited colour (#2609, Simon Benedict).",
          "1Password’s extension says once how to add Cra in the 1Password app (#2817, Ajitem Sahasrabuddhe).",
          "uBlock Origin can be shared across profiles (#2521, Paulo Molina), and a broken link in another browser’s folder no longer keeps extensions from their apps (PR #2805, gwsbhqt).",
          "Dictation connects in Claude’s side panel (#2534, web-ia-44), and D.Bridge 2 reaches D.Launcher 2 (PR #2509, Juraj Blahunka).",
          "Extensions stay quick on a busy Mac (#2499, PR #2502, Maxime).",
          "A local page shows its own icon (#2700, PR #2702, Michisato), and files dropped by agents can be up to 2 GiB (Discussion #2660, Seyfullah Zekrullah).",
          "Copy URL keeps everything after a # in the address (PR #2777, gwsbhqt), and a bookmarks file from Safari keeps its names and folders (PR #2785, gwsbhqt).",
          "RSS live folders show titles right, and merged GitHub requests leave their folder in the background again (#2719, PR #2720, Khairul Haziq; #697, shylock-wu).",
          "A calendar folder says “Not signed in” when Google asks you to sign in again (PR #2583, Myron).",
          "The sidebar no longer calls an event that runs for days “Now” (#2819, Abrar Zha and Rizki Salminen on Discord).",
          "Saved passwords for a site’s sign-in box are imported and offered (#2492, Andrea on Product Hunt).",
        ],
      },
      {
        title: "Less work, fewer crashes, and agents",
        // no clip: nothing on screen
        items: [
          "Four crashes fixed: moving a page to another window, the pointer over the window’s buttons in the Library, a right-click on a picked tab in a closed folder, and closing a window as it goes full screen on macOS 27.",
          "Cra uses less memory and does less while idle, hidden or with many tabs (PRs #2231, #2635, #2636, #2638, #2639, #2665, #2557, Zingzy; PRs #2542 to #2545, #2550, #2551, #2584, #2644, #2645, Myron; PR #2795, Clément Knoderer; PRs #2762, #2765, Ben Kitia; PRs #2690, #2693, Shirish Pothi).",
          "When graphics fall back to the CPU after a crash, Cra offers to relaunch (#2637, PR #2681, Myron).",
          "Hidden tabs go to sleep together again, and extensions get the right place for every tab (#2674, #2678, Toni Biočić).",
          "Agents keep Cra’s tools when Cra restarts, and their tabs no longer bring Cra in front of the app you’re in (#2567, Maarten Engelen; #2714, PR #2713, gwsbhqt).",
          "Agents’ scripts, clicks, waits and downloads are steadier, passwords in addresses are hidden from them, and the cra command opens files and links (PRs #2505, #2528, #2531, #2668, #2736, #2738, #2745, #2752 and many more, gwsbhqt; #2715, PR #2718, Ajitem Sahasrabuddhe).",
          "Scripts can hand agents pictures (#2491, gwsbhqt), and headless launches stay out of the Dock and out of your way (#2658, PR #2657, gwsbhqt).",
        ],
      },
      {
        title: "Engine",
        body: "The engine is 159.0.8154.113-30, with every security fix Chrome stable has shipped.",
        // no clip: an engine build
      },
    ],
    changes: {
      added: [
        "French, Japanese and Ukrainian (#240)",
        "A language of its own for Cra (#2539)",
        "Every command in the command bar (#2588)",
        "Folders open under a held tab (PR #2629)",
        "Boosts in the Arc import (#1858)",
        "Tuck Picture in Picture away (#2680)",
        "Artwork gradient for the player (PR #2338)",
        "Outlined shapes on a capture (#2154)",
        "Pinned tabs can open as copies in Today, and Open All in New Tabs (PR #2493)",
        "Subtitles in Picture in Picture (PR #2512)",
      ],
      changed: [
        "Onboarding asks for Standard or Strict ad blocking (#2694)",
        "Built-in site shortcuts can be changed (PR #2552)",
        "Engine 159.0.8154.113-30",
      ],
      fixed: [
        "Mission Control on macOS 27 left the picked window behind (#2596)",
        "Dragging a split pane dragged the window (#2711)",
        "Sharing the screen with sound in Google Meet (#2586)",
        "Pages that fade in stayed blank for seconds (#2818)",
        "LinkedIn flashed with Dark websites on",
      ],
    },
  },
  {
    version: "1.0.4",
    date: "2026-12-23",
    title: "Cra in your language, split panes you can rearrange, and closer to Arc",
    lede: "Cra 1.0.4 speaks Turkish, Russian and Chinese, lets you lift a split pane out and put it anywhere, translates text you select, and closes many of the last gaps to Arc.",
    summary:
      "Cra 1.0.4 speaks Turkish, Russian, Simplified Chinese and Traditional Chinese, and a split pane lifts out by its bar and lands where you drop it. Text you select in a page translates on your Mac, uBlock Origin can be your ad blocker, and Peek, Boosts, the Library, the tab switcher, Capture and the shortcut settings come closer to Arc. New settings, off until you turn them on, shorten long tab titles, offer to clean up old tabs, colour tabs and reuse a tab that’s already open. Gmail in dark mode, extensions that lost their data at a restart, dead keys in password fields and Save Image As work again, installed web apps stay open when you quit Cra, and Cra does less while it sits idle. Thank you, Yaman Devrim, timido22, OwenSalah-sk, jerry699, gwsbhqt, Anoninz, Clément Knoderer, Toni Biočić, Zingzy, Tofu-Water-Drinker, Paolo Insogna, Mike Medved, notdanna, Ethan Dreiz, Kaloyanes, Colas NAUDI, Luis Kisters, golfettina, Dom Bavetta, Ammaar Alam, Abrar Zha, DaddioTime, Omar Abouelleil, Stock Value, Quinn Battersby, Shirish Pothi, Phil Glass, BrThanasak, Anvith Reddy Nagulapally, 0xJeu, Myron, Advait Thakur, Humayoun Baig and Roman Borodavkin, for the pull requests, and Gilad S., Abrar Zha, Satoshi Morita, manonstreet, cosin, Justin Dwyer, baptistechretien, Tarık Kavaz, landfish, Jesús Otero, Aaweg Bhaladhare, VnctMgnr, Andreas Schäfer, mrPreskovik, Blazmad, Maxime, Corentvn, davy-60fps, drale2k, Florian Gareis, zhanglolo, aerialascent, Nitin Gupta, Mats Finsås, YashashGaurav, Cameron Pak, CryptoAlgo, Judah, Wladimir, Artem Iashkov, nocedias, rimodev74, Dmitrii, LetianLi, Chris Corrado, ItsGreenFire, achjqz, Abner Shang, Wence87, Jason Joseph, Coleman Smith, Giorgi Tediashvili, Rafael Polanco, untitledpng, milind, Matthew R. M., Rikki Prince, u/OrlandoSignal and u/Specialist_Owl_6612 on Reddit, Kyle Sonlin, odkotoi and MadLadLol on X, and Duro, chanew, jealousgx and Partition-Doornail on Discord, for the reports and ideas.",
    sponsors: [
      { login: "bdebon", name: "Benjamin Code" },
      { login: "DushiRox", name: "Roxana Rodriguez" },
      { login: "ishibashi-yuki", name: "Yuki Ishibashi" },
      { login: "yh94jzcvf6-gif", name: "yh94jzcvf6-gif" },
      { login: "rewse", name: "Tats Shibata" },
      { login: "Seasons7", name: "Keisuke Hata" },
      { login: "imBilalx", name: "Bilal Akhtar" },
      { login: "unamashana", name: "Hana Mohan" },
      { login: "jean-marie-r", name: "Jean-Marie R." },
      { login: "mromerom", name: "Matthew R. M." },
    ],
    highlights: [
      {
        title: "Cra in your language",
        lead: true,
        media: {
          src: "/releases/1.0.4/languages.mp4",
          poster: "/releases/1.0.4/languages.jpg",
          alt: "With Cra in Turkish, a right-click on a pinned tab opens its menu, all in Turkish; the pointer goes down to Şuraya Taşı, which lists the Spaces and Yeni Alan…. Then the + at the bottom of the sidebar opens its menu: Yeni Alan, Yeni Klasör, Yeni Tuval, Yeni Boost and Yeni Sekme.",
          width: 1520,
          height: 968,
        },
        items: [
          "Cra’s own menus, settings and dialogs are in Turkish (PRs #2391, #2487, Yaman Devrim), Russian (PRs #2438, #2445, timido22), Simplified Chinese (PRs #2386, #2483, OwenSalah-sk, with jerry699 and Anoninz, PR #2396) and Traditional Chinese (PR #2390, gwsbhqt).",
          "Whole sentences are translated instead of pieces, so each language keeps its own word order, and keys and language names follow Cra’s language (#2389, #2405, #2469, #2484, #2486, Yaman Devrim).",
        ],
      },
      {
        title: "Split View you can rearrange",
        body: "Drag a pane by its bar and it lifts out while the others make room; drop it beside, above or below to turn or stack the split, not only to trade places (PR #2403, Mike Medved).",
        media: {
          src: "/releases/1.0.4/split-rearrange.mp4",
          poster: "/releases/1.0.4/split-rearrange.jpg",
          alt: "Two pages side by side: the Wikipedia pane is dragged by its bar and lifts out as a small card, the Linear pane widens to make room, and it lands below as Add Bottom Split. Dragged again to the right edge, it lands beside Linear, on the other side from where it began.",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Translate what you select",
        // no clip: the translation comes from Apple’s own languages, which each Mac downloads
        items: [
          "Select text in a page, right-click and choose Translate: the translation opens beside it, made on your Mac (#2131, PR #2412, notdanna).",
          "Languages already on your Mac translate without Apple’s pop-up (#2393, Dmitrii; PR #2413, Ethan Dreiz).",
        ],
      },
      {
        title: "New settings, off until you turn them on",
        media: {
          src: "/releases/1.0.4/tab-colors.mp4",
          poster: "/releases/1.0.4/tab-colors.jpg",
          alt: "A right-click on the Hacker News tab, Tab Color and the blue dot tint its row in the sidebar blue; the same on the tab above, with purple, leaves two coloured rows.",
          width: 1520,
          height: 968,
        },
        items: [
          "A tab in the sidebar can have a colour of its own (#2178, PR #2280, Paolo Insogna).",
          "Responsive tab titles, in Settings ▸ Max: a title too long for its row gets a shorter one, written by Apple Intelligence on your Mac (PR #2354, Toni Biočić).",
          "Ask to clean up tabs, in Settings ▸ Profiles: a card in the sidebar offers to archive old Today tabs (PR #2362, Toni Biočić).",
          "Opening an address that’s already open can go to its tab instead (#2179, PR #2295, Paolo Insogna).",
          "Today can have headers you make yourself, and Quick Actions can run JavaScript with what you type after them (#2180, #2181, PRs #2301, #2299, Paolo Insogna).",
          "Past searches on a site can be listed in its site search (#2478, achjqz).",
          "Pinned tabs and favorites can have shortcuts of their own, from any Space (PR #2439, DaddioTime).",
          "The empty part of the sidebar can stop moving the window, and the launch shimmer can be turned off (#2437, Chris Corrado, PR #2467, Tofu-Water-Drinker; PR #2466, Abrar Zha).",
        ],
      },
      {
        title: "Boosts, as in Arc",
        media: {
          src: "/releases/1.0.4/boost-peek.mp4",
          poster: "/releases/1.0.4/boost-peek.jpg",
          alt: "In the Library’s Boosts, a click on Paper Wikipedia opens Wikipedia in a Peek in the Boost’s warm colours, with the Boost’s editor beside the card: its colour wheel, fonts, Size, Case, Zap and Code.",
          width: 1520,
          height: 982,
        },
        items: [
          "In the Library, a Boost opens its site in a Peek with its editor beside the card (PR #2357, Luis Kisters).",
          "Size is the site’s own zoom, Shuffle varies the advanced colours too, and a Boost that’s off shows its look while you edit it (#2320, Gilad S.).",
          "The colour wheel shows its orbit, a drag is one undo step, and the CSS and JavaScript editor has more tools (PRs #2316, #2317, #2341, Clément Knoderer).",
          "The sliders reach as far as Arc’s and never black out the page (#1857, nocedias).",
          "Zap’s confirmation stays on screen, also for tall elements (#2349, Artem Iashkov; PR #2315, Clément Knoderer).",
          "In a Peek, the Site Control Center lists the site’s Boosts (#2309, Gilad S.).",
        ],
      },
      {
        title: "Peek and Split View",
        // no clip: motion and focus details
        items: [
          "A Peek shows its page while the card still opens, on Arc’s spring, and a swipe dismisses it as Arc’s does (#2363, #1826, Gilad S. and Aaweg Bhaladhare; PR #2342, Clément Knoderer).",
          "⇧⌘T brings a closed Peek back with its back and forward list (#2320, Gilad S.).",
          "Nothing stays behind when a Peek goes: its address bar and its permission card close with it (#2435, drale2k; #2372, Wladimir; #2494, untitledpng; Kyle Sonlin on X).",
          "A sign-in link that opens in a Peek starts with what the site kept for your tab (#2322, Andreas Schäfer).",
          "A Peek gets the keyboard back after an extension’s popup, and its icons are brighter in dark mode (#2304, Gilad S., PR #2377, Tofu-Water-Drinker; #2373, PR #2415, Clément Knoderer).",
          "In Split View the address bar opens over the pane you’re in, the focused pane glows as Arc’s does, and each pane has its own developer toolbar (#2320, Gilad S.; #1522, Abrar Zha and Giorgi Tediashvili; #2387, PR #2417, Clément Knoderer).",
        ],
      },
      {
        title: "Tab switcher and command bar",
        // no clip: a key press or a few pixels each
        items: [
          "⌘W in the tab switcher closes the highlighted tab, and Esc closes it while ⌘ is held (#2473, #2366, Justin Dwyer).",
          "The switcher’s cards and colours are Arc’s, it comes up sooner, and previews are there right away (PRs #2369 to #2371, Clément Knoderer).",
          "⌘T takes your keys at once, so a ⌘V right after it is never lost, and its text is level with the magnifier (PR #2388, Clément Knoderer).",
          "The command bar closes when another tab comes to the front, and with a click beside it in a window with no tab (PR #2477, Toni Biočić; #2278, Abrar Zha).",
          "The command bar blurs the page under it, not the desktop, and its Liquid Glass reads better over light pages (#2286, Abrar Zha, PR #2293, Yaman Devrim; #2433, baptistechretien).",
          "go/links open, and so does an address with a query right after the site’s name (#2344, YashashGaurav; #2284, PR #2285, Yaman Devrim and jealousgx on Discord).",
          "⌘L and an archived tab load it in the tab or pane you’re editing (chanew on Discord).",
          "Edit Ad Block Filters… opens My filters ready to type in, and Done keeps what you typed (Duro on Discord).",
        ],
      },
      {
        title: "Sidebar",
        // no clip: many small details, each a few pixels or a few frames
        items: [
          "A swipe over the floating sidebar switches Space and no longer goes back on the page (#2277, Abrar Zha, Yaman Devrim and Partition-Doornail on Discord; PR #2351, golfettina).",
          "The floating sidebar and its player take the page’s colour, not the wallpaper’s (#2276, Abrar Zha).",
          "Hovering a tab’s ✕ no longer lights up a tall patch, and names are sharp on ordinary displays under macOS 15 and older (#2459, Florian Gareis; #2374, cosin).",
          "New Group with Tab takes every tab you picked, also from its shortcut, and Duplicate keeps a tab’s name (#2368, #2376, cosin; PRs #2385, #2451, #2379, Tofu-Water-Drinker).",
          "Separate From Pinned Tab keeps the page as it is (#2457, LetianLi; PR #2460, Tofu-Water-Drinker).",
          "Dragging a tab shows one landing slot, and held on a Space’s icon it opens that Space (PR #2381, Clément Knoderer; PR #2462, Toni Biočić).",
          "⌘S slides more smoothly, and works in a window with no tab (PR #2191, Kaloyanes; #2297, PR #2325, 0xJeu).",
          "The + menu stays inside the window, many Spaces no longer push out the Library and + buttons, and a folder’s name can be typed with the pointer over another folder (#2279, Abrar Zha; #2429, davy-60fps; #2431, Tarık Kavaz).",
          "The open tab keeps its Space’s colour with the glow on, and Sidebar follows the page no longer darkens on the way to a new page (PR #2339, Dom Bavetta; #2102, milind; #1850, Satoshi Morita, PR #2452, Tofu-Water-Drinker).",
          "A folder’s preview shows a Split View as one row (Discussion #2488, Wence87).",
          "The player’s title fades as Arc’s does, and its fill follows the card’s corners (#1818, Gilad S.; PR #2218, Shirish Pothi).",
          "⌘Z brings back an empty Space after Delete Space, and moving a tab to another profile’s Space asks first (PR #2482, Ethan Dreiz; #2320, Gilad S.).",
          "Settings ▸ Profiles names a Space that searches with an engine of its own, with Reset (#2481, Jason Joseph, Toni Biočić).",
        ],
      },
      {
        title: "Library, Capture and Settings",
        // no clip: each takes a setup to show
        items: [
          "In the Library, a click on an archived tab or a picture previews it, Clear Archive asks first, and downloads land on a Library button when the sidebar is hidden (#2320, #1747, Gilad S.; PR #2489, BrThanasak).",
          "Library ▸ Media starts as Arc’s does and shows a picture as soon as it’s saved (PR #2418, Clément Knoderer; odkotoi on X).",
          "The Library’s cards, rail and window buttons match Arc’s (PRs #2255, #2330, #2331, Clément Knoderer).",
          "A capture can be saved to the Library, and stays up after Copy, Save and Send (#2154, Gilad S.).",
          "Settings ▸ Shortcuts records right on a row’s key, shows all five keys of a hyper-key shortcut, and tooltips’ keys go down as you hold them (#2156, #2154, Gilad S.; u/Specialist_Owl_6612 on Reddit, PR #2352, Tofu-Water-Drinker; PR #2450, Ethan Dreiz).",
          "The Space icon picker finds emoji by common words and offers skin tones, and two icons are Arc’s own again (#2320, Gilad S.; MadLadLol on X).",
          "The theme editor’s grain dial turns in Arc’s 20 steps (#2206, Gilad S.).",
          "The Site Control Center answers the pointer as Arc’s does (#1815, Gilad S.; PR #2324, Clément Knoderer).",
          "Every toast goes away with a two-finger swipe (#1966, Judah).",
          "In an Easel, a pinch stays centred and the page no longer scrolls past its title (#2307, #2308, manonstreet).",
          "An Arc import’s preview shows the whole Space, and its folders open (MadLadLol on X).",
        ],
      },
      {
        title: "Pages, extensions and ad blocking",
        // no clip: fixes that each take a setup to show
        items: [
          "uBlock Origin can be your ad blocker, kept up to date from its own releases (PR #2211, Kaloyanes).",
          "Dark websites darkens Gmail again (#2326, VnctMgnr).",
          "The first page you open in a new profile takes your keys, and its date and colour pickers open.",
          "Extensions keep their data and state at a restart (#2402, landfish).",
          "An extension that stops answering no longer holds your pages for good: Cra notices and restarts it. We’re still looking for the cause (#1766, Matthew R. M. and Rikki Prince).",
          "An extension’s side panel takes the keyboard when it opens, and its shortcut closes it (#2350, rimodev74, PR #2356, Tofu-Water-Drinker).",
          "An extension picked from the Extensions menu opens by the menu, and the developer Extensions menu can add and manage them (#2434, baptistechretien; #2375, PR #2416, Clément Knoderer).",
          "Dead keys work in password fields (#2310, Blazmad), and Save Image As… asks where to save (#2321, mrPreskovik, PR #2327, Yaman Devrim).",
          "Links within a site no longer flash the page’s bare background (#2332, u/OrlandoSignal on Reddit).",
          "Cookiebot’s prompt can be answered with Block cookie banners on (#2292, Mats Finsås).",
          "A crashed page shows Arc’s sad face and a reload link (#2360, Gilad S.).",
          "Remote debugging from chrome://inspect works and asks before each connection, and ⇧⌘D closes Developer Tools at the first press (#2427, Maxime; #2414, Corentvn).",
          "Air Traffic Control can match every page of one host (Discussion #2480, Abner Shang), and Copy URL leaves out Reddit’s share_id (#1517, Coleman Smith).",
          "Live folders from plugins show their line under each tab (PR #2447, Omar Abouelleil), and the developer toolbar matches Arc’s (PRs #2239, #2359, #2382 to #2384, Clément Knoderer).",
        ],
      },
      {
        title: "Windows, web apps and video",
        // no clip: other apps, desktops and full screen
        items: [
          "Installed web apps stay open when you quit Cra, and open on their own without Cra’s Dock icon (#2334, u/OrlandoSignal on Reddit).",
          "A web app’s window comes forward when its page asks (#1914, Cameron Pak).",
          "Links from other apps no longer pull you to another desktop (#1930, YashashGaurav).",
          "A link from another app opens its Little Window without flashing the browser, growing out of the pointer, at the size you last gave it (#607, Rafael Polanco, PR #2449, Kaloyanes; PR #2216, Stock Value; #2430, cosin).",
          "A page open in another window shows dimmed and sharp, as in Arc (#2290, Jesús Otero).",
          "Picture in Picture resizes with a pinch over other apps, comes home after you’ve moved it, and keeps its corner when a display is unplugged (#2400, #2394, PRs #2401, #2397, Colas NAUDI; PR #2289, Phil Glass).",
          "A video its page keeps out of Picture in Picture floats as you leave its tab, as in Arc (#2320, Gilad S.).",
          "On macOS 27, a see-through window no longer keeps the graphics chip busy, and the floating sidebar’s corner follows the screen’s (#2266, zhanglolo and aerialascent; #2275, CryptoAlgo).",
        ],
      },
      {
        title: "Less work, fewer crashes, and agents",
        // no clip: nothing on screen
        items: [
          "Cra starts sooner, hitches less in the sidebar and command bar, and does less while idle or hidden (PRs #2407 to #2410, #2422, #2426, Zingzy; PRs #2306, #2311, #2314, #2319, Ammaar Alam; PRs #2453 to #2455, Tofu-Water-Drinker; PR #2336, Myron).",
          "Pages stay sharp beside a sidebar dragged to any width (PR #2476, Quinn Battersby).",
          "The Join card no longer writes a meeting’s title to Cra’s log (#2303, Nitin Gupta).",
          "Crashes fixed: running out of open files, All Site Settings from an incognito window, leaving a page that stopped answering on the Intel app, and an update macOS refused to start.",
          "Agents can work in the background while you stay on your tab, and use one scripted tool instead of many (PR #2421, Kaloyanes; PRs #2328, #2441, #2305, gwsbhqt; PR #2463, Advait Thakur).",
          "From macOS 27, a second Tidy Tabs reuses the groups Today already has (#2167, PR #2172, Anvith Reddy Nagulapally).",
        ],
      },
      {
        title: "Engine",
        body: "The engine is 159.0.8154.113-16, with every security fix Chrome stable has shipped.",
        // no clip: an engine build
      },
    ],
    changes: {
      added: [
        "Turkish, Russian, Simplified and Traditional Chinese (#240)",
        "Translate selected text (#2131)",
        "Rearrange, turn and stack a split by dragging a pane (PR #2403)",
        "uBlock Origin as the ad blocker (PR #2211)",
        "Tab colours, reuse of open tabs, Today headers, JavaScript Quick Actions (#2178 to #2181)",
        "Responsive tab titles and Ask to clean up tabs (PRs #2354, #2362)",
        "Shortcuts for pinned tabs and favorites (PR #2439)",
        "Save to Library for captures (#2154)",
      ],
      changed: [
        "Boosts, Peek, the tab switcher and the Library closer to Arc (#2320)",
        "Installed web apps stay open when Cra quits (#2334)",
        "Shortcuts are recorded on the row’s key (#2156)",
        "Engine 159.0.8154.113-16",
      ],
      fixed: [
        "Gmail stayed light with Dark websites on (#2326)",
        "Extensions lost their data at a restart (#2402)",
        "Dead keys in password fields (#2310)",
        "Save Image As… didn’t open (#2321)",
        "Swiping the floating sidebar also went back on the page (#2277)",
      ],
    },
  },
  {
    version: "1.0.3",
    date: "2026-12-21",
    title: "Drawn in the window as in Arc, smaller updates and a quieter Mac",
    lede: "Cra 1.0.3 draws the floating sidebar, the command bar, Peek and the find bar inside the browser window as Arc does, updates in a small download, and does far less while it sits idle.",
    summary:
      "Cra 1.0.3 draws the floating sidebar, the command bar, Peek, the find bar and a folder’s preview inside the browser window, as Arc does, and updates by downloading only what changed, about 25 MB instead of 250 MB. Hidden with ⌘H its pages stop drawing, and the sidebar, timers, pollers and the command bar’s index do far less while Cra sits idle. You can add your own search engines for every profile, Arc’s launch shimmer and a first-launch intro play as Cra starts, Easels get Arc’s hover, double-click and size pill, the Library’s Spaces page reorders and edits themes in place, the Archive travels between Macs with Sync, and containers come per profile with a switch to turn them off. Links between sites no longer flash white, installed web apps behave as their own apps, and many fixes land for the sidebar, Peek, Little Windows, the command bar, Settings and agents. Thank you, Zingzy, Clément Knoderer, gwsbhqt, Toni Biočić, Myron, Kaloyanes, Chandraprakash Darji, Giorgi Tediashvili, Yaman Devrim, Duro, Tofu-Water-Drinker, Advait Thakur, Quinn Battersby, Shirish Pothi, EzraNz, Mike Medved, Stanislav Zhatikov, Abrar Zha, shepardxia, Yegor Korobeynikov, Lukas Baranauskas, Kevin Schaich, Dom Bavetta, Naman Rusia, Ammaar Alam, Sado4 and barish, for the pull requests, and Gilad S., Abrar Zha, EzraNz, milind, manonstreet, Chandraprakash Darji, Anvith Reddy Nagulapally, bryzyvibe, Spiros Baxevanakis, hightechdad23, Aaweg Bhaladhare, CryptoAlgo, Filip Bednarik, Shantanu, therealstein, Judah, Ellen, Mateusz Major, anvar, Shao-Xiang Yuan, Alexander Arutyunov, bowhead, Akihiro MATSUSHiMA, baptistechretien, Tarık Kavaz, Robert J. P. Oberg, Simon, viossy81, Vinh Le, Kevin Schaich, Ben Samuels-Kalow, John Bezustally, kurashi-notion, Girum Tihtina, Daniel McDonald, Nik, byteoxo, adamhruby, zachvpeirce, Numbered Dev, Duro, u/OrlandoSignal on Reddit, Rei on X, and bentsai, SARRAF, Partition-Doornail, Daniel J. Lewis, nyx and Macstein23 on Discord, for the reports and ideas.",
    sponsors: [
      { login: "aexvir", name: "Alex Viscreanu" },
      { login: "clintonsbm", name: "Clinton Barreto" },
      { login: "YashashGaurav", name: "~BlacKHawK~" },
      { login: "zachvpeirce", name: "zachvpeirce" },
      { login: "sfitzgerald09", name: "sfitzgerald09" },
      { login: "benkitia", name: "Ben Kitia" },
      { login: "acyrl", name: "Acyr Locatelli" },
    ],
    highlights: [
      {
        title: "Drawn in the browser window, as in Arc",
        body: "The floating sidebar, the command bar, Peek, the find bar and a folder’s preview are now drawn inside the browser window, as Arc’s are, instead of in windows of their own. None of them can end up on another desktop or stay behind when their window closes. ⌃Tab, toasts and the tab tooltips stay windows of their own, as in Arc (#1927, PRs #1941, #2137, EzraNz).",
        lead: true,
        // no clip: on screen it looks the same; what changes is that the overlays belong to the window
      },
      {
        title: "Smaller updates",
        body: "An update downloads only what changed since the release you have, about 25 MB instead of the whole 250 MB app, signed and checked before it’s applied. If the small download can’t be used, Cra falls back to the whole app (PR #1892, Shirish Pothi).",
        // no clip: an update in the background
      },
      {
        title: "A quieter Mac while Cra sits idle",
        // no clip: energy and memory use, nothing on screen
        items: [
          "Hidden with ⌘H, Cra’s pages stop drawing and know they’re hidden, as Chrome’s do, in browser windows, Little Windows and Peeks (#1912, Shantanu and Zingzy).",
          "The sidebar’s top bar no longer redraws its buttons and builds fonts on every change, and saves of sidebar.json and history are smaller and leave the main thread (#2260, therealstein; PR #2037, Zingzy).",
          "Sync looks at its folder every 5 minutes while Cra is in the background, and right away when you come back (#2224, PR #2232, Chandraprakash Darji).",
          "Idle timers, the performance recorder, live folders, the floating sidebar, the toolbar and downloads stop polling when nothing is happening (PRs #1994, #1995, #2025, #2027, #2225, Zingzy; PRs #2065 to #2068, #2183 to #2186, Myron).",
          "The command bar’s index takes 58 % less memory and answers twice as fast, and its search persists between opens (PRs #1996, #2197, Zingzy; PR #2237, Ammaar Alam).",
          "Hidden tabs’ WebGL memory, the window shadow, tab-switcher thumbnails, favicons and the Dock icon take less memory and give it back under pressure (PRs #2202, #2196, #2030, #2028, #2193, #2035, Zingzy).",
          "Content blocking does less work per page, WebKit pages load their rules only when one opens, and the filter worker sleeps when idle (PRs #2120, #2198, #2222, #2145, #2043, Zingzy).",
          "A memory and CPU leak in how the sidebar watched its data is gone, and Spaces are laid out only when near the one you’re on (PRs #1993, #2024, Zingzy).",
          "Pasting a page of text into the command bar no longer freezes Cra, and deleting a suggestion writes off the main thread (PRs #2194, #2229, Chandraprakash Darji).",
        ],
      },
      {
        title: "Your own search engines",
        media: {
          src: "/releases/1.0.3/search-engines.mp4",
          poster: "/releases/1.0.3/search-engines.jpg",
          alt: "Settings ▸ Profiles: https://wikipedia.org/wiki/%s is typed into Add a search engine and added as Wikipedia; then in ⌘T, typing wikipedia.org offers Search Wikipedia, Tab turns it into a Wikipedia pill, and “Arc browser” is searched.",
          width: 1520,
          height: 968,
        },
        items: [
          "Settings ▸ Profiles adds a search engine from one field, its address with %s, for every profile; its keyword then takes Tab in the command bar (PR #2248, Toni Biočić).",
          "The search engine menu offers Brave and Ecosia, and a single page can switch between Chrome’s and Safari’s engine from the Space and tab menus (PR #2092, Shirish Pothi).",
          "Settings ▸ General ▸ New tab opens ▸ Web Page opens a page in the new tab, so an extension’s new tab page shows (#2008, hightechdad23).",
          "The command bar says “Tab or Space” when Space starts a site search, and its selected row’s ✕ is drawn as a tab row’s (#2048, Gilad S.; PR #2086, Tofu-Water-Drinker).",
          "Show Full URL shows the whole address, scheme included, and cra:// pages too (#2000, PR #2003, Kevin Schaich).",
        ],
      },
      {
        title: "Arc’s launch shimmer and a first-launch intro",
        body: "As Cra starts, a soft white band rises up each window, as Arc’s does (#2207, Gilad S.). The first time Cra opens, a short silent intro plays before the “A calmer way to browse” cover: Cra’s four colours come in, circle and curl into its mark (#1877, Aaweg Bhaladhare).",
        media: {
          src: "/releases/1.0.3/launch-intro.mp4",
          poster: "/releases/1.0.3/launch-intro.jpg",
          alt: "On a first launch, Cra’s four colours come into the dark one at a time, circle the middle and curl into its mark, which settles as the “A calmer way to browse” cover and its Get Started button fade in.",
          width: 1520,
          height: 922,
        },
      },
      {
        title: "Easels, as in Arc",
        media: {
          src: "/releases/1.0.3/easel.mp4",
          poster: "/releases/1.0.3/easel.jpg",
          alt: "In a light Easel, a double-click on empty canvas starts a text box with the white Aa size pill beside it; “Moodboard ideas” is typed, the box is let go, the pointer over its text draws a tight outline round it, and a click picks it again with the Aa pill.",
          width: 1520,
          height: 968,
        },
        items: [
          "The pointer is a hand over an Easel’s items, and an unpicked text box gets a tight outline round its text (#2247, manonstreet; PR #2253, barish).",
          "A double-click on empty canvas starts a text box there, ready to type (#2244, manonstreet).",
          "The Aa size pill is white in Light and Arc’s size, pointing at its text box (#2243, manonstreet).",
        ],
      },
      {
        title: "The Library’s Spaces and themes",
        media: {
          src: "/releases/1.0.3/library-spaces.mp4",
          poster: "/releases/1.0.3/library-spaces.jpg",
          alt: "In Library ▸ Spaces, the Weekend card is dragged by its handle to the left; Personal slides aside to preview the new order, and Weekend lands before it.",
          width: 1520,
          height: 968,
        },
        items: [
          "Library ▸ Spaces previews the new order as you drag a card, opens the theme editor from a card’s brush, and lights tabs and folders under the pointer (PRs #2256, #2257, #2258, Clément Knoderer).",
          "The theme editor’s swatches have Arc’s faint rim and slide between pages, the grain dial has Arc’s 20 dots, and it stays on the screen near its edge (#2206, Gilad S.; PR #2259, Clément Knoderer; #1984, Mateusz Major).",
          "Dark themes’ grain is Arc’s fine one, and imported Arc themes keep their Display P3 colours and light translucency through edits (PRs #2192, #2195, #2234, #2240, Zingzy).",
          "An Arc import keeps folders’ custom icons and your “Warn before quitting” choice (PR #2147, Zingzy; #1999, Gilad S.).",
        ],
      },
      {
        title: "Sync, containers and imports",
        // no clip: settings and data that move between Macs
        items: [
          "With Sync through CloudKit, the Archive travels between your Macs, and tabs restored right after an auto-archive pass survive the next merge (#2166, #2165, Anvith Reddy Nagulapally).",
          "Each profile has containers of its own, and Settings ▸ Tabs & Links ▸ Containers ▸ Use tab containers turns them off (#2012, hightechdad23; #2047, Alexander Arutyunov; Macstein23 on Discord).",
          "A Yab import brings history for spaces on shared sign-ins and Yab’s own longer history.json (#2107, #2108, Spiros Baxevanakis).",
          "The sidebar’s spaces, folders and pinned tabs are in each profile’s Chrome bookmarks, so chrome://bookmarks and extensions see them (Rei on X).",
          "A Documents live folder lists the Google Docs, Sheets and Slides you opened lately (#1918, Nik).",
        ],
      },
      {
        title: "Pages, web apps and the Mac",
        // no clip: fixes that each take a setup to show
        items: [
          "Following a link from a light site to a dark one no longer flashes white, and a site dark of its own, like YouTube’s dark theme, keeps its look (#2070, u/OrlandoSignal on Reddit; #2109, milind; #1889, Numbered Dev).",
          "Dark websites darken a mid-bright background together with its text (PR #1921, Yegor Korobeynikov), and Copy Image copies without Chrome’s toast (#2058, PR #2129, Duro).",
          "Installed web apps open alone when Cra is quit, notify under their own icon, and no longer stop the Dock icon from bringing back a minimized window (#2072, #2071, #2069, u/OrlandoSignal on Reddit and Tarık Kavaz; PR #2085, Yaman Devrim).",
          "Open and save panels follow the Mac’s language, Cra ▸ Services makes Services shortcuts work, and Warn before quitting is on by default, as in Arc (#2077; #2205, Simon; #1999, Gilad S., PR #2054, Yaman Devrim; PR #2187, Chandraprakash Darji).",
          "A page on Safari’s engine has Arc’s full right-click menu, an extension’s popup over it takes the keys, and its notice folds into a compass in the address field (#2209, viossy81; PRs #2242, #2215, Toni Biočić).",
          "The one-time code AutoFill bubble sits at the page’s field, and auto Picture in Picture comes back after a video is swapped (#2219, #2210, PRs #2220, #2221, Chandraprakash Darji).",
          "A Picture in Picture you opened stays open when you go back to its tab (#2017, PR #2019, Giorgi Tediashvili).",
          "Cra never restarts the Dock, and an extension’s downloads keep their subfolders (#1962, #1982, bryzyvibe).",
          "On macOS 27, page corners stay concentric with the window’s on PROLED MacBooks (#1819, CryptoAlgo).",
          "Settings is a dialog to tiling window managers, and the window shadow never sits on top under them (#1956, PRs #1961, #1963, Duro).",
          "A full-screen window is opaque, so a drag in the sidebar no longer beachballs the Mac (PR #2177, Toni Biočić).",
          "Standard content blocking stops the ad tabs a click opens, and Zap catches ads in frames (PR #2199, Kaloyanes; PR #2060, Yaman Devrim).",
        ],
      },
      {
        title: "Sidebar",
        // no clip: many small details, each a few pixels or a few frames
        items: [
          "⌘- and ⇧-click pick pinned folders with their tabs, picked rows take Arc’s shade, and a folder’s menu has Duplicate (#1972, EzraNz; #2081, kurashi-notion).",
          "A tab dropped between two open folder cards lands between them (#2051, bowhead; PR #2076, Tofu-Water-Drinker).",
          "Held buttons’ icons turn nearly solid, spring and travel as Arc’s do, and the address field’s buttons scale and keep their hover (#1750, Gilad S.; PRs #2143, #2144, #2146, #1989, #1990, #1991, Clément Knoderer).",
          "On ⌘S the traffic lights slide with the sidebar, and a delayed first frame no longer snaps the slide (#2022, PR #2040, Yaman Devrim; #1957, PR #1960, Duro).",
          "The floating sidebar stays out while its + menu or a Favorite’s card is open, a click in its empty space brings its window back, and in full screen another app’s edge window no longer blocks it (#1981, #2157, #1978, Abrar Zha; #2001, Shao-Xiang Yuan).",
          "Clear and the Space’s header no longer stay lit, the selected tab’s glow fades at the list’s edge, and a translucent sidebar goes flat in a window not in front (#1748, Gilad S.; #2116, Abrar Zha; #2102, milind; #2132, Gilad S.).",
          "Names sit where Arc’s do on a 1x screen, and in Light the menus’ shortcuts take the space’s colour (#2206, Gilad S.; #1971, Judah).",
          "The + menu has Arc’s icons and opens from its tail, creating a Space stays steady and survives a switch, and Tidy and Clear have Arc’s broom (PRs #2139, #2141, #2111, #2112, #2121, #2203, Clément Knoderer; PR #2241, Toni Biočić).",
          "The sidebar player shows the song’s cover on Safari’s engine and no longer flashes a card as Picture in Picture opens, and the meeting card follows its Calendar favorite (#2045, EzraNz; #1818, Gilad S.; #1983, Ellen).",
          "A middle click closes a Favorite’s tab and a Favorite can be unloaded, folders whose tabs are unloaded fade, and Move to keeps picked tabs in order (PRs #2100, #2101, Giorgi Tediashvili; #2233, adamhruby; PR #2238, Toni Biočić).",
          "Closing a tab can prefer the one above or below, a pinned folder can keep its links in it (PR #2088, Kaloyanes), and the Downloads button’s hover list shows whatever else is in your Downloads folder (PR #2125, Quinn Battersby; #1747, Gilad S., PR #1968, Mike Medved).",
          "A double click on the Library’s top zooms the window, and the swipe into the Library no longer stutters (#2114, Abrar Zha; #2023, Daniel McDonald).",
        ],
      },
      {
        title: "Peek, Little Windows and the toolbar",
        // no clip: each takes a setup to show
        items: [
          "Expanding a Peek puts its tab right below the tab it came from, and its card has Arc’s soft shadow with no line round it (#2201, Abrar Zha and SARRAF on Discord; #2005, Gilad S.).",
          "A setting closes a Peek with a swipe back on its first page, as Arc once did, and a YouTube link Shift-clicked into a Peek starts playing (#2062, Akihiro MATSUSHiMA and baptistechretien; #2103, milind and Partition-Doornail on Discord).",
          "The page behind a Peek fades without a yellow tint, and from a Peek, site settings open in a new tab (#2034, Robert J. P. Oberg; #1815, Gilad S.).",
          "Extension popups open where they belong over a Peek, and the window behind draws inactive while one is open (#1975, baptistechretien; #2130, Gilad S.; PR #2134, Yaman Devrim).",
          "The toolbar centres the address as Arc’s standard toolbar does, with Arc’s controls and a 1 pt rule under a light page’s bar, and editing it keeps the clicked text in place (PR #2250, Clément Knoderer; PR #2105, Giorgi Tediashvili).",
          "Little Windows have a Back arrow when there’s a page behind, Arc’s ✕ tile in the address bar, and ⌘[ never closes them (PRs #2104, #2106, Giorgi Tediashvili; #495, Ben Samuels-Kalow).",
          "In full screen a Little Window’s green button moves its page into the browser window, and its page menu’s Reload reloads it (#1849, Filip Bednarik; #1979, anvar, PR #2075, Tofu-Water-Drinker).",
          "New Little Window’s shortcut works on keyboard layouts with no N, Open Tab in Little Window can have a shortcut, and closed Little Windows no longer linger as blank windows (#2128, John Bezustally; #2161, zachvpeirce; #2007, Daniel J. Lewis and nyx on Discord).",
          "The find bar has Arc’s look and closes when its tab goes to another page, and the developer bar comes and goes at once (#1812, #2149, #2142, Gilad S.; PR #2200, Advait Thakur).",
        ],
      },
      {
        title: "Command bar, Settings and agents",
        // no clip: text and settings details
        items: [
          "A second ⌘T closes the command bar, the bar opens where Arc’s does, its selection shows on a dark space, and Return in an empty site search opens the site (#2006, Gilad S.; #2115, milind; PR #2031, Naman Rusia).",
          "Settings ▸ Design ▸ Command bar can draw ⌘T’s bar in Liquid Glass (Discussion #2011), and Liquid Glass reaches developer tabs and the open player (PR #2013, Dom Bavetta).",
          "Every shortcut Arc has starts at Arc’s priority, letters work on Hebrew, Russian and Greek layouts, and Settings ▸ Shortcuts has Arc’s accent keys (#2135, #2156, Gilad S.).",
          "The tab switcher’s own shortcut wins when another command shares its keys (PR #2251, Sado4).",
          "On macOS 27, Settings’ tabs take Arc’s toolbar look on glass, and ⌘W closes Settings over a window with no tab (#2158, Abrar Zha, PR #2182; #2021, PR #2039, Yaman Devrim).",
          "Picking a search engine while an extension sets it asks to turn that extension off, Max says why it can’t be enabled, and Quick Actions’ empty line reads on one line (#1987, bentsai on Discord; #1964, byteoxo; #2046, Vinh Le).",
          "Toasts can be swiped away or kept shorter, and the copied-URL toast can be turned off (PR #1967, Lukas Baranauskas).",
          "The Site Control Center’s camera is Arc’s “Capture a portion of this page”, with Arc’s sparks and Boost animations (#2154, Gilad S., PR #2176, Advait Thakur; PRs #2155, #2159, #2160, Clément Knoderer).",
          "Link previews show a long address whole after a second, and a folder preview’s rows show the tab’s whole name (PRs #1974, #1973, Stanislav Zhatikov).",
          "Agents can rename and delete folders, their glow rounds with the window, and their cursor leaves with its tab (#2133, Girum Tihtina, PR #2175, Advait Thakur; #1719, #2213, PRs #2189, #2214, Chandraprakash Darji).",
          "The agent connection is faster and safer: verified peers, structured errors, shorter tool descriptions, snapshot diffs and a compact CLI (PRs #2123, #2124, #2126, #2127, #2168 to #2174, gwsbhqt; PRs #2082 to #2084, #2090, #2091, Kaloyanes; PRs #2262 to #2264, Zingzy).",
          "⌘W in DevTools undocked into their own window closes DevTools, not the tab (#2150, PR #2152, Mike Medved).",
          "Now Playing’s volume works with VoiceOver, and Capture’s annotations stay editable (PRs #1997, #1998, shepardxia).",
        ],
      },
      {
        title: "Engine",
        body: "The engine is 159.0.8154.113-8: links between sites keep the old page on screen until the next one draws, Reload in a Little Window’s page menu acts on it, and Copy Image is silent. It has every security fix Chrome stable has shipped.",
        // no clip: an engine build
      },
    ],
    changes: {
      added: [
        "Your own search engines for every profile (PR #2248)",
        "New tab opens ▸ Web Page (#2008)",
        "Use tab containers switch, containers per profile (#2047, #2012)",
        "Duplicate Folder (#2081)",
        "Swipe back on a Peek’s first page to close it, a setting (#2062)",
        "Documents live folder (#1918)",
        "Liquid Glass command bar, a setting (Discussion #2011)",
        "Cra ▸ Services (#2205)",
        "Delta updates (PR #1892)",
      ],
      changed: [
        "Overlays drawn in the browser window, as in Arc (#1927)",
        "Arc’s launch shimmer and a first-launch intro (#2207, #1877)",
        "Easels as in Arc (#2243, #2244, #2247)",
        "Warn before quitting on by default (#1999)",
        "The Archive syncs through CloudKit (#2166)",
        "Engine 159.0.8154.113-8",
      ],
      fixed: [
        "White flash between a light and a dark site (#2070)",
        "Pages kept drawing while Cra was hidden (#1912)",
        "Idle CPU from the sidebar’s top bar (#2260)",
        "Installed web apps opened Cra’s windows and took the Dock icon (#2072, #2069)",
        "Cra restarted the Dock on first launch (#1962)",
      ],
    },
  },
  {
    version: "1.0.2",
    date: "2026-12-18",
    title: "Chrome’s security fixes, Peek and the Library as in Arc",
    lede: "Cra 1.0.2 brings Chrome stable’s 17 December security fixes, Peek and the Library moving as Arc’s do, your whole history from other browsers, and Arc’s own sheet for saving passwords.",
    summary:
      "Cra 1.0.2 moves the engine to Chromium 159.0.8154.113 with Chrome stable’s 17 December security fixes, among them a critical one. Peek opens, expands and closes on Arc’s springs, the Library’s lists, Media and Boosts match Arc 1.177, an import brings the other browser’s whole history and each of its profiles, and Chrome’s “Save password?” is asked in Arc’s own sheet. A Space’s home page can have sites of its own, split panes open and switch from the keyboard, each window keeps its own recent tabs, and many fixes land for the floating sidebar, Little Windows, Picture in Picture, the command bar, extensions and agents. Thank you, Clément Knoderer, Shirish Pothi, Toni Biočić, gwsbhqt, Abrar Zha, Devi Prasad Tripathy, Sado4, Naman Rusia, Quinn Battersby, Jordy Koppen, shepardxia, Aaweg Bhaladhare, Ruona Matthew, Mike Medved, imad-ghandour, golfettina, Yegor Korobeynikov, Yurii Karpinets and Javier Diaz, for the pull requests, and Gilad S., Abrar Zha, EzraNz, edte, cysazi, matteo845, 0xJeu, MotasR, Ian Zhelezniak, pugson, cipher-neo, Shantanu, Buniamin Shabanov, papurikamac-ops, wfles, Josh Shepherd, Eric Jiang, Cam Adair, Satoshi Morita, nocedias, Eric Wang, albinlbin, baptistechretien, calebcng, Nik, Simon, sherpascott, YashashGaurav, mikolwang321, antisnare and YamauchiT, for the reports and ideas.",
    sponsors: [{ login: "Joshua-Shepherd", name: "Josh Shepherd" }],
    highlights: [
      {
        title: "Chrome’s security fixes",
        body: "Cra’s engine moves to Chromium 159.0.8154.113, with every security fix in Chrome stable’s 17 December update, CVE-2026-155242 (critical) and 15 more (#1925).",
        lead: true,
        // no clip: an engine update, nothing on screen changes
      },
      {
        title: "Peek, as in Arc",
        media: {
          src: "/releases/1.0.2/peek.mp4",
          poster: "/releases/1.0.2/peek.jpg",
          alt: "A GitHub link clicked in the pinned crabrowser.app tab opens in Peek as the page behind draws back; Close sends the Peek back into its link, and a second Peek’s Expand turns it into a tab with a small bounce.",
          width: 1520,
          height: 968,
        },
        items: [
          "The page behind a Peek draws back as a card, 9 pt on every side at any window size, fades to 30 % and moves on Arc’s springs, taken from Arc 1.177 (#1826, Gilad S., with Aaweg Bhaladhare’s numbers in PR #1867).",
          "Expanding a Peek into a tab bounces its card a little as it lands, and a Peek closes into its link in Arc’s 0.16 s again (#1827, Gilad S.; #1757, cipher-neo).",
          "A favorite’s Peek badge springs out of the tile’s middle and eases back into it, and follows the Peek to another site (#1767, Gilad S.).",
          "Over a Peek, the sidebar’s address field keeps your pinned extensions and the Site Control Center, acting on the Peek’s page (#1891, baptistechretien).",
          "⇧-, ⌥-, ⌥⌘- and ⇧⌘-clicks in a Peek, a Little Window, a split and a page’s frames do what Arc 1.178 does, and the link preview names it (#1771, Gilad S.; PRs #1837, #1838, #1872, Toni Biočić).",
          "The Peek’s round Close, Expand and Add to Split buttons are white in Light, as Arc’s (#1869, edte).",
        ],
      },
      {
        title: "Your whole history comes along",
        // no clip: an import runs in the background, its result is ⌘T knowing old pages
        items: [
          "Importing from Arc, Chrome or another browser brings its whole history into Cra’s, so ⌘T finds every page you visited there, however old (#1726, Ian Zhelezniak; #1761, Gilad S.).",
          "Each profile after the first in the browser you import from becomes a Cra profile of its own, with its name and its spaces (#1913).",
          "Zen with separate Essentials gives each Space only its own workspace’s Essentials (#1853, matteo845).",
          "The importer lists the browsers this Mac can import from first, and its fourth row peeks out so the list reads as one that scrolls (#1917, Simon).",
        ],
      },
      {
        title: "Save passwords in Arc’s sheet",
        body: "Chrome’s “Save password?” is asked in Arc’s own sheet, “Save password for <site>?” over the key tile, with Never on this site, No and Save, instead of Chrome’s bubble at the window’s top right (#1513, Abrar Zha).",
        media: {
          src: "/releases/1.0.2/save-password.mp4",
          poster: "/releases/1.0.2/save-password.jpg",
          alt: "A sign-in form on a local test page is filled in and submitted, Cra asks “Save password for studio.localhost?” in Arc’s sheet over the key tile with Never on this site, No and Save, and Save is clicked.",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The Library, as in Arc 1.177",
        media: {
          src: "/releases/1.0.2/library.mp4",
          poster: "/releases/1.0.2/library.jpg",
          alt: "The Library opens on an empty Downloads page whose message rises in; on Media, tiles grow under the pointer, and a picture’s preview grows out of its thumbnail and shrinks back into it when closed.",
          width: 1520,
          height: 968,
        },
        items: [
          "Media’s grid, its white rim and Play badge take Arc’s sizes, a tile grows under the pointer, and a preview grows out of its thumbnail and goes back into it (PRs #1945, #1946, #1947, Clément Knoderer).",
          "Downloads and Archived Tabs have Arc’s search and Filter row, footer glyphs and row actions that light up under the pointer, and an empty page’s message sits in the middle and rises in (PRs #1898, #1907, #1908, #1933, #1935, #1936, #1951, Clément Knoderer).",
          "Boosts line up with the other lists and their switch slides, and the rail’s icons animate as Arc’s (PRs #1878, #1934, #1952, #1953, Clément Knoderer).",
          "The Library opens over a page in full screen edge to edge and sends the floating sidebar away (PRs #1896, #1897, Clément Knoderer).",
          "The downloads list has Arc’s four rows over the player, a running row’s badge and ✕, and “Cancelled · from <site>” (#1747, Gilad S.).",
        ],
      },
      {
        title: "Sites for each Space on the home page",
        body: "Right-click the home page’s sites ▸ Sites for This Space Only gives a Space its own row of sites. The search bar has Arc’s magnifier, a grey Go button and more room around its divider, and a click in the hidden sidebar no longer keeps the keys from it (#1920, sherpascott; PRs #1840, #1845, #1851, Abrar Zha; PR #1923, Yurii Karpinets).",
        media: {
          src: "/releases/1.0.2/home-space-sites.mp4",
          poster: "/releases/1.0.2/home-space-sites.jpg",
          alt: "On the home page, right-click ▸ Sites for This Space Only is ticked and Spotify is removed from the Studio space’s row; the Personal space still shows all four sites, and back in Studio the row has three.",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Selected tab glow and Clear glass",
        body: "Settings ▸ Design has Selected tab glow, which lights the open tab in the sidebar, and Clear glass, a quieter Liquid Glass whose favorites take their icon’s colours. Both are off by default (PR #1782, Devi Prasad Tripathy).",
        // no clip: the glow is too faint on a light theme to read in a clip
      },
      {
        title: "Split View and windows",
        // no clip: keyboard moves and window placement
        items: [
          "Add Right Split (⇧⌘↑) and Add Bottom Split (⇧⌘↓) open a pane beside the focused one, and ⌃⌘ with an arrow moves the focus between panes (PR #1876, Mike Medved).",
          "A tab dragged over the page slides the panes aside over Arc’s 0.2 s, and a split row’s divider is as tall as its icons (#1828, #1817, Gilad S.).",
          "Each window keeps its own recent tabs, so ⌃Tab in one window no longer takes a tab another window showed (#1910, calebcng).",
          "Links from other apps open in a Cra window on the macOS desktop you’re on (#1930, YashashGaurav).",
          "New Window and New Incognito Window from a video in full screen go full screen on a Space of their own (#1843, EzraNz).",
          "A see-through window draws macOS’s 1 pt light line inside its edge again (#1881, albinlbin).",
          "Duplicate Tab keeps the page’s session storage and history (#1893, PR #1894, imad-ghandour).",
        ],
      },
      {
        title: "Sidebar and tabs",
        // no clip: many small details, each a few pixels or a few frames
        items: [
          "Favorite tiles, their icons and the Space’s name grow with Text size past Arc’s 14 pt (#1919, matteo845).",
          "A held button’s fill shrinks about its middle and Back and Forward nudge the way they point; tab-row buttons fade their hover in Arc’s 100 ms (#1750, Gilad S.; PRs #1861 to #1864, Clément Knoderer).",
          "Rows hold still under a dragged tab, and the URL field’s buttons fade out before its line comes back (#1760, #1748, Gilad S.).",
          "A light-theme tab row’s speaker and ✕ are darker, as Arc’s (#1790, Shantanu).",
          "A new tab ends ⌘- and ⇧-click picks, Tidy Tabs joins a group with a similar name, and an empty Space deletes without asking and takes you to the Space on its left (#1931, #1929, cysazi; #1944, #1943, Abrar Zha).",
          "A swipe between Spaces blends from one page’s colour to the other’s instead of darkening (#1850, Satoshi Morita).",
          "A paused tab gets no Now Playing card, and the card opens and folds on Arc’s 0.2 s (#1818, Gilad S.).",
          "Closing a Today tab can follow the sidebar’s order, a setting (PR #1810, Quinn Battersby), and a Space’s one-colour picture takes the theme’s ink (PR #1848, Jordy Koppen).",
          "Share Favorites keeps a copy’s custom icon, name and colour (#1830, antisnare), and the address starts 1 pt further in, as Arc’s (#1763, Gilad S.).",
        ],
      },
      {
        title: "Floating sidebar, Little Windows and Picture in Picture",
        // no clip: fixes to cases that each take a setup to show
        items: [
          "The floating sidebar slides in already tinted by the page, leaves as Quit’s and other sheets not asked from it start, stays out while its ••• is open, and Esc there no longer closes the window (#1689, #1841, #1939, #1938, Abrar Zha).",
          "A click on Picture in Picture with another app’s window over Cra’s no longer hides the browser window or brings it over that app, and the pointer gets its arrow back (#1882, #1909, #1883, Abrar Zha).",
          "A video on Safari’s engine comes back from Picture in Picture under the floating sidebar, and in full screen its sliding bar is solid (#1844, #1651, EzraNz).",
          "A Little Window shows Little Arc’s download card, opens centred with Peeks around, and its clicks do what Little Arc’s do (#1928, cysazi; #1871, edte; #1771, Gilad S.).",
          "A dragged Space icon follows the pointer again (#1764, EzraNz).",
        ],
      },
      {
        title: "Command bar, find and link previews",
        // no clip: text and timing details
        items: [
          "The command bar’s rows are Arc’s 13 pt medium with Arc’s arrow, ⌘A then Delete empties it, it follows text still being composed in an input method, and an archived tab’s row can be deleted (#1759, Gilad S.; #1846, Cam Adair; #1803, papurikamac-ops; #779, MotasR).",
          "Typing “Pin to <folder>” finds that folder’s row (#1832, Eric Jiang), and Quick Actions open a saved address from an alias (PR #1687, Naman Rusia).",
          "Find in page is Arc’s 32 pt bar with arrows once words are found and a red NOT FOUND (#1812, Gilad S.).",
          "The link preview waits 80 ms and fades, so it no longer flickers across links, and leaves with its page (#1811, wfles; PR #1895, golfettina).",
          "⌘. over a page runs the shortcut put on it, with no “Esc again to exit full screen” (#1955, mikolwang321).",
        ],
      },
      {
        title: "Extensions, pages and agents",
        // no clip: fixes behind the scenes
        items: [
          "An extension’s sale or welcome page for another Space waits in that Space instead of switching the window, a passkey prompt keeps its popup open, and Inspect views opens the service worker’s DevTools on screen (#1792, Buniamin Shabanov; #1498, Ruona Matthew; #1823, Gilad S.).",
          "Extensions see the right tab index, so Surfingkeys acts on the tab in front (#1854, edte).",
          "chrome:// settings pages leave out what Arc’s leave out and About says Cra, and DevTools docked to a page has Arc’s handle (#1768, #1762, Gilad S.).",
          "chrome://flags’ Auto Dark Mode for Web Contents darkens pages again, and Secure Input goes off as soon as a password field loses focus (#1831, Josh Shepherd; #1865, Eric Wang).",
          "Edit ▸ AutoFill Verification Code fills a page’s one-time code, Copy Link strips trackers from every copy menu, and the update offer shows the release notes (PRs #1801, #1902, #1890, Shirish Pothi).",
          "Boost’s Zap and eyedropper line up at any Boost Size, Capture Full Page keeps a Boost on Safari’s engine, and a site can have several Boosts, one on at a time (#1911, Nik; #1857, nocedias).",
          "Cookie banners give clicks back where a lock outlives the banner (PR #1906, Yegor Korobeynikov), Japanese input’s Return and Esc stay in a dialog’s field (PR #1874, Sado4), and adding a shared Easel says when it can’t save (PR #1859, shepardxia).",
          "Agents read pages faster and in fewer tokens, their face stays steady on the tab, a full-page screenshot no longer shrinks the page, the header banner is per pane with Pause and Resume, and Codex’s config no longer doubles a quoted header (PRs #1804, #1884, #1885, Shirish Pothi; #1833, #1834, 0xJeu; PRs #1855, #1860, #1899, gwsbhqt; PR #1870, Sado4).",
          "Notifications keep Cra’s own icon whatever app icon you pick: macOS reads it from Cra.app (#1746, pugson).",
        ],
      },
    ],
    changes: {
      added: [
        "Sites for This Space Only on the home page (#1920)",
        "Add Right/Bottom Split and ⌃⌘ arrows between panes (PR #1876)",
        "Selected tab glow and Clear glass, off by default (PR #1782)",
        "AutoFill Verification Code (PR #1801)",
        "Quick Actions aliases in the command bar (PR #1687)",
        "Whole-history import from other browsers (#1726, #1761)",
      ],
      changed: [
        "Chromium 159.0.8154.113 with Chrome’s 17 December security fixes (#1925)",
        "Peek, the Library, the command bar and find in page as in Arc (#1757, #1812, #1826, #1827, #1759)",
        "Save password in Arc’s sheet (#1513)",
        "Recent tabs per window (#1910)",
        "Each imported profile becomes a Cra profile (#1913)",
        "CEF builds are gone (#1793)",
      ],
      fixed: [
        "Floating sidebar, Picture in Picture and Little Window fixes (#1689, #1841, #1882, #1909, #1928, #1938, #1939)",
        "Command bar ⌘A Delete, input methods and Pin to (#1846, #1803, #1832)",
        "Links from other apps on the current desktop (#1930)",
        "Secure Input and force-dark flag (#1865, #1831)",
      ],
    },
  },
  {
    version: "1.0.1",
    date: "2026-12-17",
    title: "Chrome’s security fixes, and sync through CloudKit",
    lede: "Cra 1.0.1 brings Chrome stable’s latest security fixes, sync that works with iCloud Drive off, pictures behind the home page, and Arc’s Developer Mode and Refresh button.",
    summary:
      "Cra 1.0.1 moves the engine to Chromium 159.0.8154.108 with Chrome stable’s 15 December security fixes. Sync with iCloud can run through CloudKit, so it works on a Mac where iCloud Drive is off, the home page can show a picture behind it, and a Corners slider rounds or squares Cra’s own shapes. Developer Mode, the Refresh button, link previews and the Site Control Center look and behave as Arc’s, a Space uses a profile or containers, and many fixes land for windows, extensions, downloads, imports and sync. Thank you, Clément Knoderer, Toni Biočić, Farmer Paul, Floyd Haremsa, Ian Zhelezniak, gwsbhqt, Devi Prasad Tripathy, Phil Glass, Roman Borodavkin, Dom Bavetta, Jordan Etzler, Shirish Pothi and Aurélien Allienne, for the pull requests, and Gilad S., Tats Shibata, Samuel Awini, Abrar Zha, Mares, EzraNz, Chandraprakash Darji, kouzhigang, Rick Stokkingreef, hnaandrianaivo-lab, Satoshi Morita, Mario Habenbacher, elsinge, dhruvsheth10, Jayant Yadav, Dasein, Rizqi Mubarak, Paulo Molina, papurikamac-ops, softwarefollower, quape, cipher-neo, Duro, Shantanu, Filip Bednarik, Stock Value, Maxdme124 on Reddit, Macstein23 on Discord and Tracey on Arc’s Discord, for the reports and ideas.",
    sponsors: [
      { login: "dennis-ryan", name: "Dennis Ryan" },
      { login: "elwafdy", name: "Ali El-Wafdy" },
      { login: "vace117", name: "vace117" },
      { login: "mgray88", name: "Mike Gray" },
      { login: "kevinisyoung", name: "Kevin Young" },
      { login: "yegor-korobeynikov", name: "Yegor Korobeynikov" },
      { login: "Cliffpro", name: "Cliff Huizenga" },
    ],
    highlights: [
      {
        title: "Chrome’s security fixes",
        body: "Cra’s engine moves to Chromium 159.0.8154.108, with every security fix in Chrome stable’s 15 December update (#1784).",
        lead: true,
        // no clip: an engine update, nothing on screen changes
      },
      {
        title: "Sync through CloudKit",
        body: "Settings ▸ Sync ▸ Sync through CloudKit, off by default and set on each Mac, keeps Sync with iCloud going even with iCloud Drive off, as on a Mac whose company turns it off. It switches while Cra runs, with no restart, and your other Macs and iPhone keep syncing with this one while iCloud Drive is on. Settings ▸ Sync says in plain words when iCloud is full or asks Cra to wait, and Details… shows what each round did (#1670, Tats Shibata).",
        // no clip: Sync through CloudKit turns on only in a copy signed with Cra’s iCloud entitlements, and the clip copy isn’t
      },
      {
        title: "Pictures behind the home page",
        body: "The home page’s corner button has Background: Cra’s own Sand, Ribbons, Dusk and Space Colors, your desktop wallpaper, or a picture of your own, kept for each Space. The page turns light or dark to suit the picture (#1684, Samuel Awini).",
        media: {
          src: "/releases/1.0.1/home-background.mp4",
          poster: "/releases/1.0.1/home-background.jpg",
          alt: "The home page’s corner button opens Background, and Sand, Ribbons and Dusk are picked in turn, each drawn behind the page, which turns dark on Dusk. Last, Your Picture puts a photo behind the search.",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Corners",
        body: "Settings ▸ Design ▸ Sidebar ▸ Tab size has a third slider beside Height and Text: Corners, from square to round for every corner Cra draws in the sidebar and around the page, with Arc’s at 100 %. The window’s own corners, menus and popovers keep macOS’s shapes (Ideas #1755, PR #1779, Devi Prasad Tripathy).",
        media: {
          src: "/releases/1.0.1/corners.mp4",
          poster: "/releases/1.0.1/corners.jpg",
          alt: "Settings ▸ Design ▸ Sidebar beside the sidebar. The Corners slider is dragged from 100 % to 0 %, and the favorites and the selected tab turn square, then to 200 %, and they turn round, the tab a capsule.",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Developer Mode and Refresh, as in Arc",
        media: {
          src: "/releases/1.0.1/developer-mode.mp4",
          poster: "/releases/1.0.1/developer-mode.jpg",
          alt: "Developer Mode turns on for crabrowser.app: the sidebar’s row gets ← → ↻ ⌄ and the page the developer bar. ⌄ opens Reload, Refresh (Ignore Cache), Clear Cookies and Refresh, View Source and Developer Tools. A click at the end of the bar’s address puts the caret there, roadmap is typed with suggestions under it, and Return opens the roadmap.",
          width: 1520,
          height: 968,
        },
        items: [
          "Developer Mode’s ← → ↻ ⌄ take Arc’s sizes, ⌄ lights up under the pointer and opens its menu where you pressed (#1730, #1733, Gilad S.).",
          "The Developer Mode bar has Arc’s lock and address sizes and a red lock on http, and its address edits as Arc’s does: the caret lands where you click, suggestions open with your first edit, and an edit stays after a click away (#1731, #1736, Gilad S.).",
          "Refresh shows its ✕ only half a second into a load, Refresh (Ignore Cache) has Arc’s double arrow, and the menu has Arc’s rows and words, Reload and Refresh (Ignore Cache) (#1733, Gilad S.).",
          "A slow page shows it in the loading bar, which widens into its sweeping track after 3 seconds as Arc’s does, in place of the “Still waiting” notice (#942, Gilad S.).",
          "Tooltips no longer show once the window lost the focus or the pointer left (#1732, Gilad S.).",
        ],
      },
      {
        title: "Tab containers",
        // no clip: rules about which tabs land in which container, shown in the 1.0 clip
        items: [
          "A Space uses either a profile or containers, never both. Move to Container shows in Spaces on Default, and a container’s tab moved into a profile’s Space asks first (Discussion #1749, Toni Biočić).",
          "A container’s tabs get your Spaces’ extensions with their data, and a tab an extension opens from a container’s tab stays in that container (Macstein23 on Discord).",
          "Links a container’s tab opens with ⌥-click or a middle click into a split, or with ⌥⌘-click into a Little Window, stay in that container (#1751, #1752, Toni Biočić).",
          "Clear Data… also empties a container on sites that open in Safari’s engine, and Clear Browsing Data for a profile clears the profile, not the container whose tab is open (#1753, PR #1808, Toni Biočić).",
          "Other apps can open a page in a named container with an ext+container: link, the format of Firefox’s container extension (#1716, Rick Stokkingreef).",
        ],
      },
      {
        title: "Sidebar and tabs",
        // no clip: many small details, each a few pixels or a few frames
        items: [
          "Folders open and close at Arc’s pace with their front edge drawn throughout, folder and split rows take the tabs’ corners, and hover shades fade as Arc’s do (PRs #1685, #1690, #1694, #1712, #1722, Clément Knoderer).",
          "A folder’s SF Symbol is sized by what it draws, so it matches Arc’s glyphs (PR #1683, Clément Knoderer).",
          "Three-colour themes are drawn as Arc draws them, and an Arc import keeps all three colours (#1581, Abrar Zha, with Tracey on Arc’s Discord).",
          "The floating sidebar takes a tint from the page behind it again, as in Arc (#1689, Abrar Zha).",
          "Pinned tabs and folders collapsed under a Space’s header show while the header is hidden, and Favorites that aren’t loaded can fade as tabs do (#1715, hnaandrianaivo-lab).",
          "A quick flick between Spaces still slides to the next one, at Arc’s pace (#1700, Maxdme124 on Reddit).",
          "Dragging a Space in the Space dock no longer crashes Cra (#1764, EzraNz).",
          "Hovering the download bin’s thumbnail opens the downloads list, as the Library button does (#1718, Chandraprakash Darji).",
          "With combined tabs and the toolbar hidden, ← → ↻ show only in the panes’ bars (#1796, Paulo Molina).",
          "The sidebar’s address field shows Arc’s red crossed-out lock on an http page, and the site controls button draws Arc’s squircle (#1737, #1742, Gilad S.).",
          "Sidebar follows the page takes a page’s colour half a second after it loads, not two or three (#1704, Satoshi Morita).",
          "A search opened by dropping text reads “apple - Google Search” at once, not its address (#1800, papurikamac-ops).",
          "Pinning to a folder from the command bar says “Pinned to <folder>” (#1503, softwarefollower).",
        ],
      },
      {
        title: "Command bar and links",
        // no clip: rows and wording, nothing that moves
        items: [
          "A command whose name you start typing comes in view above the pages, so “dar” lists Extension: Dark Reader (#1775, Mares).",
          "A site search without %s opens its address on its keyword and Return, and words that go in an address’s path keep their slashes (#1785, #1777, kouzhigang).",
          "⇧⌘C with the command bar on a page’s row copies that page’s address and closes the bar (#1758, Duro and Nicky Molina).",
          "⌥⌘-click opens a Little Window by default, as in Arc, and the link preview says where a link opens, on a capsule in a dark shade of the Space’s colour (#1771, Gilad S.).",
          "In the Site Control Center a right-click on an extension opens its menu, and with a Boost on the button is Arc’s filled squircle with its sparks (#1769, Gilad S.).",
          "The home page’s command bar keeps no hover shade on rows that move under a resting pointer (#1765, EzraNz and Nicky Molina).",
        ],
      },
      {
        title: "Windows",
        // no clip: fixes that need full screen, macOS Spaces, Mission Control or another app
        items: [
          "Mission Control’s outline hugs a see-through window on macOS 26 too (#1693, Abrar Zha, Aurélien Allienne).",
          "The window’s top edge shows the resize cursor on hover, as the other edges do (#1711, Abrar Zha).",
          "Switching away from a tab open in two full-screen windows no longer takes you to the other window’s Space (#1774, Rizqi Mubarak).",
          "A new window opened in full screen keeps what you start typing (#1318, Jayant Yadav, PR #1680, Roman Borodavkin).",
          "An Incognito window stays dark, its empty card and command bar too, under View ▸ Appearance ▸ Light or on a light Mac (#1702, dhruvsheth10).",
          "The bar that slides down over a full-screen video is solid behind the traffic lights on macOS 27 too (#1651, EzraNz).",
          "A Raycast hotkey brings Cra’s window to the front (#1789, quape).",
          "A stacked page in Split View no longer creeps up its pane when the window is resized (#1668, Dasein).",
          "⌘` goes between the browser window and Settings past a video’s Picture in Picture window (#1051, Chandraprakash Darji).",
          "A tab open in another window says “Click here to see it in this window.” (#1499, Mares).",
          "A new Incognito or Blank Window on the home page opens on its search, and the search shows its caret at launch and after a sidebar rename.",
          "Before a page paints, its card fills out to the toolbar’s edges, with no strip down the sides.",
        ],
      },
      {
        title: "Extensions, downloads and boosts",
        // no clip: fixes that need a real extension, a download or a boost
        items: [
          "An extension’s popup opened by its shortcut or ⌘T’s row opens at the window’s top left, as in Arc (#1703, Filip Bednarik, Mares).",
          "Bitwarden’s popup keeps its window, title bar and traffic lights however long it loads (#1710, Chandraprakash Darji).",
          "An attached popup with no tab open keeps its colours, with no grey wash over it (#1787, Shantanu).",
          "Pinned extensions’ badges no longer refresh Favorites in every Space, which made scrolling and typing lag (PR #1695, Jordan Etzler).",
          "Favorites’ icons sit on whole pixels at their tiles’ middles, as in Arc, instead of up to a pixel left and blurred (#1763, Gilad S.).",
          "With Ask Where to Save Each File, a download is listed once Save gives it a place, and Cancel leaves no row (#1706, PR #1713, Phil Glass).",
          "⇧⌘S on a PDF saves the PDF itself (#1699, elsinge).",
          "A link that only downloads closes its blank Peek as the download starts, as in Arc (#1756, cipher-neo).",
          "A page in a Little Window or Peek gets its site’s boost, the blocker’s hiding, the cookie banner rules and theme data, as a tab does (#1739, PR #1743, Farmer Paul).",
          "A boost’s JavaScript runs only on its own site (#1740), and a boost switched off before its page loaded leaves no background behind (#1741, Farmer Paul and Nicky Molina).",
          "A long Peek swipe keeps following your fingers with growing resistance, as in Arc (#1728, Gilad S.).",
        ],
      },
      {
        title: "Settings, import and sync",
        // no clip: small settings and data fixes
        items: [
          "Settings’ switches are macOS’s own, in your accent colour, as in Arc’s Settings (#1772, Gilad S., #1788, Shantanu).",
          "An Arc import brings Arc’s ⌘T memory, and its archive up to the 10,000 tabs Cra’s archive keeps (#1726, PRs #1729, #1745, Ian Zhelezniak).",
          "Sync keeps settings an older Mac leaves out of its bundle (#1723, PR #1725, Dom Bavetta).",
          "A page that keeps changing its title no longer makes Cra rewrite its sync bundle every 2 seconds, so iCloud finishes uploading (#1707, Mario Habenbacher).",
          "Links passed to other apps, Handoff and Share keep their escapes, so SharePoint documents open in Office (PRs #1735, #1738, Floyd Haremsa).",
          "A new tab sent on to an app’s address that no app opens stays open, as in Chrome (PR #1814, Shirish Pothi).",
        ],
      },
      {
        title: "For agents",
        // no clip: agent tools, nothing on screen
        items: [
          "browser_headers sets HTTP headers for an agent’s own tabs, in their session only, and refuses the headers that protect a page (PR #1721, gwsbhqt).",
          "tab_handoff hands a windowless agent page to you in place, and a page taken with ⌘O becomes your ordinary tab (Discussion #1064, Stock Value, PR #1709, gwsbhqt).",
          "Agents can type into a field inside a hidden block, such as Gmail’s compose window (#1717).",
        ],
      },
    ],
    changes: {
      added: [
        "Sync through CloudKit, off by default (#1670)",
        "Home page backgrounds (#1684)",
        "Corners slider in Tab size (#1779)",
        "ext+container: links (#1716)",
        "browser_headers and tab_handoff for agents (#1721, #1709)",
      ],
      changed: [
        "Chromium 159.0.8154.108 with Chrome’s 15 December security fixes (#1784)",
        "Developer Mode, Refresh, link previews and Site Control Center as in Arc (#942, #1730, #1731, #1733, #1736, #1769, #1771)",
        "A Space uses a profile or containers (Discussion #1749)",
        "Native switches in Settings (#1772)",
        "Folder animation, corners and hover fades as in Arc (#1685, #1690, #1694, #1712, #1722)",
      ],
      fixed: [
        "Space dock drag crash (#1764)",
        "Mission Control outline on macOS 26, Space jumps in full screen (#1693, #1774)",
        "Container links and Clear Data… (#1751, #1752, #1753)",
        "Extension popups, downloads, boosts in Little Windows (#1703, #1710, #1706, #1739)",
        "Sync with older Macs and busy pages (#1723, #1707)",
      ],
    },
  },
  {
    version: "1.0.0",
    date: "2026-12-15",
    title: "Cra 1.0",
    lede: "Cra is 1.0. Arc’s sidebar, Spaces, Peek, Little Windows and split view on Chromium, with your Arc spaces, tabs and passwords brought over in one go, and nothing leaving your Mac.",
    summary:
      "Cra 1.0 is the stable Cra. Tab containers keep a tab’s cookies and site data apart, Liquid Glass can dress the sidebar’s controls, folders work as in Arc, ⌘-clicked links open in Arc’s order by default and toasts take Arc 1.177’s look, along with fixes for windows, downloads, extensions and agents. Thank you to the 74 contributors who sent code, to everyone who reported one of the 940 issues fixed so far, to our sponsors, and to everyone on r/CraBrowser and Discord who tried every build. Thank you, Dom Bavetta, Toni Biočić, golfettina, gwsbhqt, Abrar Zha, Aurélien Allienne and Roman Borodavkin, for the pull requests, and Vy, cipher-neo, davidpoteet, Sam Shepherd, Buniamin Shabanov, Chandraprakash Darji, nooxiano, nematatu, Fragers, Tiziano Galizia, barish, citizen of glass, Andreas Schäfer, EzraNz, Mares, Stanly, Tinus, VonkOne on Reddit, and Abid, nyx and Sztaba on Discord, for the reports and ideas.",
    sponsors: [
      { login: "jake-dev-99", name: "jake-dev-99" },
      { login: "jelenajansson", name: "Jelena Jansson" },
      { login: "rabbit-roger", name: "rabbit-roger" },
      { login: "idStar", name: "Sohail Ahmed" },
      { login: "komatsushima", name: "Ko Matsushima" },
      { login: "saivan", name: "theChosenOne" },
      { login: "nobig-deals", name: "nobig.deals" },
      { login: "guilebarbosa", name: "Guilherme Barbosa" },
      { login: "kevh-c", name: "Kevin Healy-Clarke" },
      { login: "adhiboud", name: "adhiboud" },
      { login: "joodaloop", name: "Judah" },
      { login: "farmerpaul", name: "Farmer Paul" },
      { login: "davidpoteet", name: "davidpoteet" },
      { login: "AmmDuncan", name: "Ammiel Yawson" },
      { login: "its-julian", name: "Julian" },
      { login: "quape", name: "quape" },
      { login: "sirlaughalot90", name: "Jan Schaller" },
      { login: "annihalated", name: "Nihal Sahu" },
      { login: "maiksuke", name: "Mairon Mihkelsoo" },
      { login: "michalcerny", name: "Michal Černý" },
      { login: "heyitsbarish", name: "barish" },
      { login: "lucasrcosta", name: "Lucas Costa" },
      { login: "jonphipps", name: "Jon Phipps" },
      { login: "gtrufitt", name: "Gareth Trufitt" },
      { login: "gc4rzfwvw5-bot", name: "Themistoklis G" },
      { login: "Assurance-Contractors", name: "Assurance Contractors" },
      { login: "loeffelandi", name: "Andreas Schäfer" },
      { login: "ivncarfax", name: "ivncarfax" },
      { login: "bakari45", name: "bakari45" },
      { login: "Czeresnioch", name: "Czeresnioch" },
      { login: "Mtze", name: "Matthias Linhuber" },
      { login: "anik8das", name: "Aniket Das" },
      { login: "snecserc", name: "snecserc" },
      { login: "pugson", name: "pugson" },
    ],
    highlights: [
      {
        title: "What 1.0 means",
        body: "1.0 is the stable Cra. It does what Arc does, every day, for the people who left Arc for it, and around 3,000 Macs open it each day. Every bug fixed since October came with a test that fails without it. 3,622 of those tests are locked to the issue or crash they fixed, and no release goes out while one of them fails.",
        lead: true,
        // no clip: what the release means, nothing to film
      },
      {
        title: "Tab containers",
        body: "Containers keep a tab’s cookies and site data apart from your other tabs in the same Space, so you can be signed in to two accounts on one site side by side. Cra starts with Firefox’s four, Personal, Work, Banking and Shopping. Pick Move to Container in a tab’s menu, and the links it opens stay in its container. Settings ▸ Tabs & Links ▸ Containers lists them, and Clear Data… empties one without removing it (#1535, Vy).",
        media: {
          src: "/releases/1.0.0/tab-containers.mp4",
          poster: "/releases/1.0.0/tab-containers.jpg",
          alt: "Two Postbox tabs are both signed in as Anna. One tab is moved to the Work container, its row gets Work’s orange bar and the page shows Not signed in. It signs in as Ben, and the other tab is still signed in as Anna.",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Liquid Glass in the sidebar",
        body: "Settings ▸ Design ▸ Liquid Glass sidebar controls, off by default, gives the favorites, the address field, the header buttons and the tab you’re on macOS’s own glass, with a slider for how much shows through (PR #1465, Dom Bavetta, with Abrar Zha).",
        // no clip: filmed after the launch, when the Mac is free
      },
      {
        title: "Folders work as in Arc",
        body: "New Folder puts the folder at the end of Pinned, and Settings ▸ Tabs & Links ▸ New folders at the top puts it first if you liked that better (#1649, cipher-neo). A folder opens and closes in its own window only (#1664, davidpoteet), and one press of Close This Folder on a closed folder closes every open tab inside it (#1493).",
        // no clip: filmed after the launch, when the Mac is free
      },
      {
        title: "Arc’s ⌘-click order by default",
        body: "⌘-clicked links open below the tab you’re on, as in Arc, and a pinned tab’s next link goes to the top once newer tabs came in past its list. The switch stays in Settings for anyone who wants it the other way (PR #1506, PR #1667, Toni Biočić, #1607, Sam Shepherd).",
        // no clip: where new tabs land, shown by the containers clip's sidebar as it is
      },
      {
        title: "Arc’s toast",
        body: "Toasts take Arc 1.177’s look, your theme’s colour under a light sheen with semibold text, measured on four themes (#1531, Abrar Zha).",
        // no clip: filmed after the launch, when the Mac is free
      },
      {
        title: "Sidebar and tabs",
        items: [
          "Settings ▸ Tabs & Links ▸ Renamed pinned tabs show the page you’re on, off by default as in Arc (#1560, Buniamin Shabanov).",
          "A tab that’s open in another window says so, with Show Here, instead of a blur (Abid on Discord).",
          "The island player’s artist line goes back to the playing tab, and no click on the island reaches the tab behind it (#1657, Chandraprakash Darji, PR #1663, Toni Biočić).",
          "The island opens without an empty band when the page gives no track length (#1666, nooxiano).",
          "Peek opens and closes smoothly around the link it came from (PR #1644, golfettina).",
          "The Library swipe moves as Arc’s does, and the sidebar’s controls fade with the Space (PR #1650, golfettina).",
          "Folder previews close when the sidebar starts paging (PR #1648, golfettina).",
          "Dragging the edge of a floating sidebar on the right follows the pointer, not half of it (#1631, nematatu).",
          "Back and Forward keep their history menu open after a hold (PR #1679, Roman Borodavkin).",
          "A double click on Back, Forward or Refresh beside the traffic lights goes back or forward and leaves the window’s size alone (#1671, Fragers).",
          "A tab you left on the iPhone lands at the top of a Space’s Today, and follows the phone’s next page until you touch it (VonkOne on Reddit).",
          "A toolbar that slid out stays while the pointer goes up to 24 pt past the window’s top edge (PR #1656, Abrar Zha).",
        ],
      },
      {
        title: "Settings",
        items: [
          "Settings search finds British spellings, so “favourites” finds Share Favorites across Spaces (#1678, Tiziano Galizia).",
          "The first tab and the window’s title take the name you chose for the member card (Discussion #1585, Abrar Zha).",
          "General’s address bar choice has colour pictures, like New tab opens below it.",
        ],
      },
      {
        title: "Windows",
        items: [
          "On macOS 27 a see-through window keeps macOS’s own shadow, not a light box under it (#1672, barish, citizen of glass).",
          "A window right under the menu bar keeps its shadow round it and leaves the menu bar see-through (#1068, Andreas Schäfer, PR #1665, Aurélien Allienne).",
          "The title bar that slides down over a full-screen video is solid behind the traffic lights (#1651, EzraNz).",
          "A window that gets its page back in the background leaves the keyboard with the window you’re in (#1499, Mares).",
          "The command bar no longer floats over another app after you switch away, and coming back with ⌘Tab no longer waits on a system lookup (nyx on Discord).",
          "Picture in Picture starts when another app leaves only a thin strip of Cra’s window in sight (#1043, Stanly).",
        ],
      },
      {
        title: "Downloads",
        items: [
          "With Ask Where to Save Each File, the download animation waits for Save and never plays on Cancel (#1645, Tinus).",
          "A download from a Little Window no longer slides in a full-screen window from another Space (#1459, Sztaba on Discord).",
        ],
      },
      {
        title: "Extensions",
        items: [
          "The command bar lists an extension from the start of its name, so “dark” finds Dark Reader (#1580, Mares).",
          "Running an extension’s action while its popup is open closes the popup, however it was opened (#1654, Mares).",
          "A shortcut’s popup in full screen with the sidebar hidden gets its frame (#1582, Mares).",
          "NordPass opens even when no tab is open (PR #1646, golfettina).",
        ],
      },
      {
        title: "For agents",
        items: [
          "page_snapshot takes a selector, page_wait waits for a title or for text to go, sessions can stay alive for a set time and be listed and closed, windowless agent pages no longer open Mail or other apps from links, agents hear about permission cards and other native prompts, and cra schema shows one tool’s full schema (PRs #1659, #1660, #1661, #1673, #1674, #1675, gwsbhqt).",
          "When the bridge is off, its message points to Settings ▸ AI ▸ Agents (#1559, Buniamin Shabanov).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "The find bar searches the page a link loads under it again, as it did in 0.1.70.",
          "Cra no longer quits at launch on a Mac where macOS can’t read Cra’s bundle identifier.",
        ],
      },
      {
        title: "What’s next",
        body: "The iPhone app keeps its own track on the App Store, and Arc’s last day is 22 December. Cra still imports Arc’s data from disk after that.",
        // no clip: a note on what comes after 1.0
      },
    ],
    changes: {
      added: [
        "Tab containers, on by default with Firefox’s four (#1535)",
        "Liquid Glass sidebar controls, off by default (#1465)",
        "New folders at the top and Renamed pinned tabs show the page you’re on, both off as in Arc (#1649, #1560)",
        "A tab open in another window says so, with Show Here",
      ],
      changed: [
        "New Folder goes to the end of Pinned, folders open per window (#1649, #1664)",
        "Arc’s ⌘-click order is the default (#1506, #1607)",
        "Toasts in Arc 1.177’s look (#1531)",
        "Peek and Library swipe animations (#1644, #1650)",
      ],
      fixed: [
        "Window shadows on macOS 27 and under the menu bar (#1672, #1068)",
        "Extension popups, the command bar’s extension rows, NordPass (#1654, #1580, #1582, #1646)",
        "Save As animation, Little Window downloads (#1645, #1459)",
        "Find bar on a page a link loads",
        "One crash at launch",
      ],
    },
  },
  {
    version: "0.1.71",
    date: "2026-12-13",
    title: "A home page, new Settings, and ⌃Tab across Spaces",
    lede: "A window with no tab can open on Cra’s own home page, Settings has tabs with their pages listed down the left, and ⌃Tab goes to your recent tabs in every Space, as Arc does now.",
    summary:
      "0.1.71 adds a home page for windows and spaces with no tab, lays Settings out as tabs with their pages down the left, and lets ⌃Tab reach your recent tabs in every Space, as Arc 1.177 does. The sidebar can take the colour of the page in front, picked tabs drag as one stack with their count, Dark websites works page by page, and a see-through window costs macOS far less GPU. The command bar runs extensions and replaces a pin with the page in front, Split View glows round the focused pane, and many details and fixes land in the sidebar, Picture in Picture and extension popups. Thank you, Toni Biočić, golfettina, Abrar Zha, gwsbhqt, Roman Borodavkin, Shirish Pothi, Aurélien Allienne, Floyd Haremsa, Clément Knoderer, rocktane, Robert Jandow and Farmer Paul, for the pull requests, and Mares, Buniamin Shabanov, Birol Sevim, ryansegal1, manonstreet, Andreas Schäfer, zombopanda, Alexander Arutyunov, Luis Felipe Zaguini, Jules Lofficial, nooxiano, Ruona Matthew, softwarefollower, kirkeskov, Akshat Samdani, Toms Ernests Velme, Eric Jiang, Olegario, EzraNz, Alexandre Bonefons, tusharpandey13, Ellen, Sado4, Msilikale Msilanga, Adarsh V, KOTH, Mateusz Major, and Pacct, tomas2043 and casey on Discord, for the reports and ideas.",
    sponsors: [{ login: "anik8das", name: "Aniket Das" }],
    highlights: [
      {
        title: "A home page",
        body: "With Settings ▸ General ▸ New tab opens ▸ Home Page, a window or space with no tab shows Cra’s own page: a search that works as the command bar does, the sites you added with Add Website…, a greeting and What’s New, each turned on or off from its right-click menu. ⌘T then opens a New Tab that shows it. Command Bar, Arc’s empty window, stays the default. The search bar’s look is Abrar Zha’s, from Discord.",
        media: {
          src: "/releases/0.1.71/home-page.mp4",
          poster: "/releases/0.1.71/home-page.jpg",
          alt: "With New tab opens set to Home Page, ⌘T opens a New Tab showing Cra’s home page, and typing in its search box lists suggestions",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Settings, laid out again",
        body: "Settings opens on General, the big choices on one page, and Design, Tabs & Links, AI and System list their pages down the left, after mockups by Pacct on Discord. A row that only matters while another setting is on shows only then, every row lines up, and each Design row has its picture. Your settings stay as they were.",
        media: {
          src: "/releases/0.1.71/settings-layout.mp4",
          poster: "/releases/0.1.71/settings-layout.jpg",
          alt: "Settings opens on the member card, then General, Design with its pages down the left (Address bar, Sidebar, Pages) and Tabs & Links",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌃Tab across Spaces, as in Arc",
        body: "⌃Tab now goes to your recent tabs in every Space, and the sidebar changes Space with it, as Arc 1.177 does (#1526, #1561, Abrar Zha). ⌃→ and ⌃← move through the cards even while a page has the keyboard (#1611, Sado4), and after a launch it lists only the tabs you’ve opened since (#1576, Abrar Zha). Tabs & Links ▸ Behavior keeps the old way: “⌃Tab stays in the current Space” and a ring on tabs from another Space.",
        media: {
          src: "/releases/0.1.71/ctrl-tab-across-spaces.mp4",
          poster: "/releases/0.1.71/ctrl-tab-across-spaces.jpg",
          alt: "⌃Tab shows recent tabs from two Spaces as cards; letting go on a tab in Personal slides the sidebar there, and ⌃Tab again goes back to Studio",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The sidebar can follow the page",
        body: "Design ▸ Sidebar ▸ Sidebar follows the page, off by default, gives the sidebar and the window around your pages the colour the toolbar takes from the page in front, as Safari’s bar does. A translucent sidebar keeps its glass below the top. It isn’t in Arc (#1566, Aurélien Allienne).",
        media: {
          src: "/releases/0.1.71/sidebar-follows-page.mp4",
          poster: "/releases/0.1.71/sidebar-follows-page.jpg",
          alt: "With Sidebar follows the page on, the sidebar turns blue on crabrowser.app, white on Wikipedia and dark on GitHub",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Picked tabs move as one",
        body: "Tabs picked with ⌘ or ⇧ drag as one stack with their count and names, “B and 11 more” once five or more fold, and the rows stay where they are, as in Arc. Dropped on a split, they all go in or none do, and one ⇧⌘T or ⌘Z brings back every picked tab that a single ⌘W closed (#1507, #1508, #1515, #1516, Toni Biočić).",
        media: {
          src: "/releases/0.1.71/picked-tabs-move-as-one.mp4",
          poster: "/releases/0.1.71/picked-tabs-move-as-one.jpg",
          alt: "Hacker News, Are.na and Instrument Serif are picked with ⌘-click and dragged as one stack into the Launch folder",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Dark websites, page by page",
        body: "Dark websites now darkens each page inside the engine from its first paint, with nothing added to the page, and a site can be dark on its own from its Site Control Center while the switch is off (#1529, Shirish Pothi).",
        media: {
          src: "/releases/0.1.71/dark-website-per-site.mp4",
          poster: "/releases/0.1.71/dark-website-per-site.jpg",
          alt: "Dark Website for This Site from the command bar turns Wikipedia dark while Hacker News stays light, then turns it light again",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A lighter load on the Mac",
        body: "A see-through window’s shadow is now drawn once under it, so macOS stops redrawing it whenever anything on screen moves: with an animation behind the window, WindowServer’s GPU went from 57 % busy to 11 % (#1068, Andreas Schäfer and zombopanda; #1402, Alexander Arutyunov). A hidden sidebar wakes Cra 19 times a second instead of 41 to 45, and tabs hidden for 30 seconds give their GPU memory back: 160 MB for 20 hidden tabs instead of 433. Power saving mode can also turn on at 20% battery, as Arc’s Battery Saver did (#1483, nooxiano).",
        // no clip: less work for the GPU and fewer wake-ups change nothing on screen
      },
      {
        title: "More new things",
        // no clip: a list of small additions, each its own setting or command
        items: [
          "The command bar runs an extension’s action from Arc’s “Extension: <name>” rows (#1580, Mares), makes the page in front a pinned tab’s page with Arc’s “Replace Pin with Current Page” (#1537, Eric Jiang), and finds Open Passwords as “Manage Passwords” (#1543, ryansegal1).",
          "Design ▸ Command bar ▸ Recent tabs can be None, so an empty ⌘T is the field alone, as in Zen (#1564, rocktane).",
          "Exit (⎋) can be given other keys, and the full-screen hint has “Edit the shortcut ↗” under it, as in Arc (#1512, Toni Biočić).",
          "Design ▸ Pages ▸ Show the toolbar without waiting brings the hidden toolbar out and puts it away at once (#1556, #1633, Abrar Zha).",
          "AI ▸ Agents ▸ Show what agents do brings the pages an agent opens to the front as sidebar tabs (#1557, Msilikale Msilanga).",
          "Your member card can carry a name of your choosing (#1625, Abrar Zha).",
          "A second Clear on Today archives the last tab too, and each Clear is one ⌘Z (#1612, golfettina).",
        ],
      },
      {
        title: "Closer to Arc",
        // no clip: many small details, each a few pixels or a few frames
        items: [
          "Split View’s gap follows the page margin and its divider’s pill always shows, the focused pane glows on a dark space (#1521, #1522, Abrar Zha), and holding ⌥ turns a pane’s ✕ into Separate from Split View (#1539, casey on Discord).",
          "Pin Tab and Unpin Tab say where the tab went: “Pinned Tab to <space>” (#1503, softwarefollower).",
          "A closed folder with open tabs in sight offers Arc’s − (Close This Folder) to close them (#1493, Mateusz Major).",
          "Copy URL leaves out Google Ads’ gad_ keys, srsltid and the rest of Arc’s tracking keys (#1517, kirkeskov).",
          "The sidebar’s address field slides its text as the magnifier comes and goes, and a long address fades out instead of a “…” in the middle (#1489, #1492, Abrar Zha).",
          "Folder cards move with their rows when the list shifts (#1477, Abrar Zha), and two folder cards in a row sit 6 pt apart (Discussion #1511, Toni Biočić).",
          "The tab card is as wide as its name and site and shows the page’s icon (#1524, #1579, Toni Biočić).",
          "⌘-clicked links line up after their page’s whole list, ⌘W after a ⌘-click goes back to its opener, a ⌘-click on a long list scrolls to the new tab, and a ⌘-click group from a favorite shows its first link’s logo (#1505, #1509, #1525, #1578, Toni Biočić).",
          "A drop on an open group’s card goes into that group, and a group closing at the end of a scrolled list stays put (#1502, #1504, Toni Biočić).",
          "A light colourless theme is Arc’s grey, and an opaque light theme dims by its intensity behind another app (#1401, manonstreet).",
          "The floating sidebar: a click in it brings its window forward (#1491), a popover it opens keeps it out (#1487), a confirmation it asks for hangs on the window (#1519), and a press on its empty space closes the Site Control Center (#1514, all Abrar Zha).",
          "The hidden sidebar comes out at the edge while the Dock is up (#1528, Toms Ernests Velme) and stays in while Capture is up (#1583, Mares).",
          "Chrome’s device chooser and “Save password?” sit centred at the top of the page, where Arc puts its chooser (#1513, Abrar Zha).",
          "Recent screenshots join the Library button’s list only once Library ▸ Media is on (#1468, Birol Sevim), and come from the folders Arc watches, without freezing Cra (#1501, Toni Biočić).",
          "A Developer Mode site’s row is Arc’s ← → ↻⌄ with the toolbar hidden too (#1544, ryansegal1).",
          "The address pill’s glyphs, the narrow docked sidebar’s ← → ↻ and the sidebar toggle take the navigation’s weight (#1472, #1475, Abrar Zha; #1597, Clément Knoderer).",
          "The Space icons at the sidebar’s foot keep fading after a swipe is let go (#1553, Clément Knoderer), and shared favorites blend through a Space swipe and stay still on a jump past the next one (#1609, golfettina; #1488, Abrar Zha).",
          "Picture in Picture follows a pinch smoothly, springs back from the screen’s edge, and a flick sends it to a corner (#1534, golfettina).",
          "The theme editor shrinks away when you change Space or open the Library, and the sidebar and toolbar follow its Light or Dark at once (#1485, #1495, #1496, golfettina).",
        ],
      },
      {
        title: "Fixes",
        // no clip: fixes, most need a real site, an extension, a second Mac or full screen
        items: [
          "Dark websites turned off stays off after updating from 0.1.70, and the Site Control Center’s Dark Website row shows what the page really does.",
          "A full-screen video in its own Space leaves no black window behind (#1538, tomas2043 on Discord; #1518, KOTH and Adarsh V), and a window quit in full screen comes back into full screen without a black Space (#1467, Jules Lofficial).",
          "A pinned tab closed with ⌘W, and any tab whose page went, loads fresh when shown again instead of an old copy (#1476, Luis Felipe Zaguini; #1533).",
          "Extension popups that load slowly keep their window, from their button or a shortcut (#1640; #1582, Mares); with no tab open they fit their content and close on a second click (#1601, golfettina); and the Extensions menu shows their icons (#1606, golfettina).",
          "Extension shortcuts set with ⌃ fire on ⌃ (#1552, Floyd Haremsa), welcome pages don’t reopen in a space opened later (#1558, Buniamin Shabanov), Enpass finds the Enpass app (#1473, Birol Sevim), and a passkey prompt keeps more popups open (#1498, Ruona Matthew).",
          "Reddit’s comment pictures open from a Peek (#1545, Olegario), and a video going full screen in a Peek moves to a tab (#1642, gwsbhqt).",
          "Outlook.com loads with the ad blocker on (#1549, Alexandre Bonefons), Lexware’s print view gets its PDF (#1530, Andreas Schäfer), YouTube can open in Safari’s engine (#1540), and Google’s “Continue as” and Chrome’s other bubbles draw their buttons readable (#1595, Ellen).",
          "A page without a title names its tab by its address (#1560, Buniamin Shabanov), and the Cra menu no longer waits on macOS’s login item check (#1584, Buniamin Shabanov).",
          "A hover shade follows the resting pointer when the sidebar or Archive moves under it (#1546, EzraNz), and a tab blurred because another window showed it comes back once that window moves on (#1499, Mares).",
          "A Tidy Tabs group’s name gets its width back after a hover (#1479, Abrar Zha), and a folder’s preview leaves with the floating sidebar (#1527, Akshat Samdani).",
          "Little Windows: a download asks where to save on the Little Window (#1459), a video leaving full screen comes back over the browser window (#1536, Roman Borodavkin), a link into Little Cra keeps you on your Space (#1523, Toni Biočić), and opening Cra again leaves the window you used last in front (#1639, Floyd Haremsa).",
          "Sync keeps Today tabs in place when two Macs merge (#1568, Floyd Haremsa) and removes the sync providers’ conflict copies (#1562), leaving your own files alone.",
          "⌘S hides the sidebar on the home page (#1569), ⌃Tab keeps the tab you left by switching Space, and Home Page keeps an empty tab you named.",
          "Clear on a Spaces card asks before leaving a page with unsaved changes, and the find bar keeps its search when only an ad or widget loads in the page.",
          "Space swipes and the Library keep the floating sidebar’s material, its backdrop opaque while it settles, the sidebar toggle fading with the window buttons and the player card’s colours (#1484, #1486, #1494, #1497, #1608, #1610, golfettina).",
          "The Boost editor keeps Done and Undo in reach with a long name (#1480, Farmer Paul).",
          "Live Calendar rests while the Mac is idle and frees memory when its hidden pages close, and the glass player card shows no line across its top (#1567, #1632, Shirish Pothi).",
          "The app icon’s C sits where it looks centred, and Segments’ overlaps are see-through (#1469, Robert Jandow).",
          "No empty AutoFill box flashes over the command bar, and two crashes are gone: a fast double-click on a sidebar button, and closing a Safari’s engine tab while its camera card is up.",
          "Usage stats count where links from other apps open only by kind, never by a space (#1599, Toni Biočić).",
          "Agents: an agent session opens Cra only at its first tool call, a Cra an agent opens stays hidden, and one restarted is yours again (#1570, tusharpandey13); agent tabs and unloaded pages no longer keep the Mac awake (#1554, #1555, gwsbhqt).",
          "Agents: page_snapshot pages, scopes and caps what it returns, input tools say whether a click was sent and why a target was refused, page_wait names what it’s still waiting for, and page_read, page_console, page_network, page_drag, page_batch, tabs_list and cra doctor --mcp take new options (#1573, #1574, #1590, #1592, #1602–#1605, #1613–#1616, #1626, #1627, #1629, #1630, #1635–#1638, gwsbhqt).",
          "Thanks for the steadier tests and the agent bridge’s sandboxed build (#1541, #1572, #1575, #1577, #1587, #1596, #1598, #1600, #1634, Roman Borodavkin; #1542, golfettina).",
        ],
      },
    ],
    changes: {
      added: [
        "Home Page for windows and spaces with no tab (New tab opens ▸ Home Page)",
        "Settings: tabs with their pages down the left, General for the big choices",
        "⌃Tab across Spaces, as Arc 1.177, and ⌃← ⌃→ in the switcher (#1526, #1611)",
        "Sidebar follows the page (#1566)",
        "Command bar: Extension rows, Replace Pin with Current Page, Manage Passwords (#1580, #1537, #1543)",
        "Recent tabs ▸ None, Show the toolbar without waiting, Show what agents do, Power saving at 20% battery (#1564, #1556, #1557, #1483)",
      ],
      changed: [
        "Picked tabs drag as one stack; one ⇧⌘T brings back every tab one ⌘W closed (#1515, #1516)",
        "Dark websites per page, and per site with the switch off (#1529)",
        "Drawn window shadow, quieter hidden sidebar, hidden tabs give GPU memory back (#1068, #1402)",
        "Split View gap, divider and focus glow (#1521, #1522, #1539)",
      ],
      fixed: [
        "Black windows after a video’s own-Space full screen or a full-screen relaunch (#1538, #1467)",
        "Pinned and unloaded tabs load fresh (#1476, #1533)",
        "Slow extension popups, extension shortcuts and welcome pages (#1640, #1552, #1558)",
        "Outlook.com, Reddit pictures in a Peek, Lexware print view (#1549, #1545, #1530)",
        "Dark websites off after an update from 0.1.70",
        "Two crashes",
      ],
    },
  },
  {
    version: "0.1.70",
    date: "2026-12-10",
    title: "Unread dots on favorites, and Reveal Current Tab",
    lede: "Favorites for Gmail, X, WhatsApp and Messenger show a dot while something is unread, ⌃Space finds the open tab in the sidebar, and Split View swaps its panes, all as in Arc.",
    summary:
      "0.1.70 puts Arc’s unread dot on Gmail, X, WhatsApp and Messenger favorites, brings Arc’s Reveal Current Tab to ⌃Space, and lets Split View swap its panes. The window’s own full screen says how to leave it and Esc leaves in two presses, Settings ▸ Icon builds the app icon from a mark and a background, an idle window costs less GPU, and full-screen videos can get a Space of their own. Spotify and SoundCloud play in Safari’s engine, ⌘W walks back through the tabs you were on, and many details of the sidebar, the command bar and the find bar now look as they do in Arc. Thank you, Abrar Zha, Pedro Calogero, Dom Bavetta, Robert Jandow, golfettina, Myron, gwsbhqt, Roman Borodavkin, Aurélien Allienne, Toni Biočić, Felix Grassl and Ruona Matthew, for the pull requests, and manonstreet, Nikita Sirovskiy, Luis Felipe Zaguini, mufaaf, Birol Sevim, song54573, GreyHuu, Mateusz Major, quape, Alexander Arutyunov, Andreas Schäfer, Jayant Yadav, bren, cysazi, 0xJeu, Md Rubel Amin, johanliebertness1-pixel, Artik, RaygekFox, juyiam, Charles, and Abid, Ady, GeneralGiggles and tomas2043 on Discord, for the reports and ideas.",
    sponsors: [{ login: "Mtze", name: "Matthias Linhuber" }],
    highlights: [
      {
        title: "Unread dots on favorites",
        body: "A Gmail, X, WhatsApp or Messenger favorite wears a small dot in its bottom right corner while the site counts something unread, as Arc’s favorites do; Messenger’s count also shows in front of its title. The dot fades in and out as Arc’s does, and Show Unread Badge at the top of the favorite’s menu turns it off for that site.",
        // no clip: the dot needs a real signed-in Gmail, X, WhatsApp or Messenger counting something unread, and the demo profile has none
      },
      {
        title: "Reveal Current Tab",
        body: "With the address in the sidebar, ⌃Space puts a ring on the open tab in the sidebar, as Arc’s Reveal Current Tab does. ↑ and ↓ move the ring through the sidebar and go round, Return opens the tab it’s on, Esc ends it, and typing searches (#1387, song54573).",
        media: {
          src: "/releases/0.1.70/reveal-current-tab.mp4",
          poster: "/releases/0.1.70/reveal-current-tab.jpg",
          alt: "In the Studio space with the address in the sidebar, ⌃Space puts a ring on the open tab, “Cra - Free, open-source Ar…”; ↓ moves the ring to the Launch folder, then to VictorKildahl/cra and to “SwiftUI | Apple Developer Documentation”, and Return opens the SwiftUI documentation",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Split View swaps its panes",
        body: "Swap Panes in a pane’s menu swaps the two sides, and a pane dragged by its bar onto the other swaps them too. The divider keeps its resize cursor and ticks as it passes the middle, and Add Split View with the command bar open makes a third pane (#1417).",
        media: {
          src: "/releases/0.1.70/split-swap.mp4",
          poster: "/releases/0.1.70/split-swap.jpg",
          alt: "A split shows Wikipedia’s Web browser page on the left and Linear’s changelog on the right; the left pane’s Split View button opens its menu, Swap Panes is picked and the two pages change sides, then the right pane is dragged by its address bar onto the left one and they swap back",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Esc leaves full screen",
        body: "Putting the window in full screen with ⌃⌘F, the green button or View ▸ Enter Full Screen shows Arc’s “To exit full screen, press ⎋.”, and Esc leaves in two presses: the first shows “⎋ again to exit fullscreen”, the next one leaves. An Esc the page uses itself, to close its dialog or in an editor, stays the page’s (#1398, manonstreet, with Pedro Calogero and Toni Biočić). A new window from one in full screen opens straight into full screen, as in Safari and Chrome (#1318, Jayant Yadav).",
        // no clip: full screen moves the window to a Space of its own that fills the display, so it can’t be filmed as the 1100 × 700 window
      },
      {
        title: "App icons from a mark and a background",
        body: "Settings ▸ Icon builds Cra’s icon from a mark and a background, four marks on nine backgrounds with Auto among them, and Original is now drawn as a layered Icon Composer icon. The tiles wrap onto new lines instead of scrolling sideways (#1399, manonstreet; #1410 and #1421, Robert Jandow).",
        media: {
          src: "/releases/0.1.70/settings-icon.mp4",
          poster: "/releases/0.1.70/settings-icon.jpg",
          alt: "Settings ▸ Icon is open over a browser window with the Segments mark on Sand; clicking the backgrounds turns the preview to Midnight, then Blue, then Forest, and clicking the marks makes it the Violet mark on Forest and then Mono on Forest, the tiles and the Current Icon name following each click",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Less work for the GPU",
        body: "A Cra window sitting idle on screen no longer keeps macOS redrawing what’s behind it: a window that draws a flat fill is opaque, grain too faint to change a pixel isn’t drawn, and only the window in front animates its loading bar, unless Power saving is on (#1068, Andreas Schäfer; #1433 and #1434, Myron). On a translucent theme, the window’s blur runs around the page cards instead of under them (#1402, Alexander Arutyunov).",
        // no clip: less redrawing behind an idle window doesn’t change anything on screen
      },
      {
        title: "New settings",
        // no clip: a list of switches, several need a video, a trackpad or Discord’s setup to show
        items: [
          "Advanced ▸ Videos ▸ Full-screen videos in their own Space, off by default: the browser window stays as it was, and a swipe goes between them (tomas2043 on Discord).",
          "Advanced ▸ Haptic feedback when switching spaces, and a space swipe now ticks as it sets off, so a quick flick ticks every time (#1392, Nikita Sirovskiy).",
          "Tabs ▸ Show a toast when tabs are archived; with it off, tabs are still archived (#1422, quape).",
          "Tabs ▸ Stretch the last row of favorites, off by default, as in Zen (Discussions #1456, Roman Borodavkin).",
          "Tabs ▸ Site icons on folders, on by default; off, Open folders on cards keeps Arc’s folder on every folder (Ady on Discord), and Change Icon… ▸ Tab’s Logo | Folder puts Arc’s folder back on one (#1426, RaygekFox).",
          "Dark websites keeps a list of sites light, and turns off for one site from its Site Control Center; the theme editor takes a hex code; Create a new Profile says profiles sync while Sync is on (#1452, #1453, #1454, Abid on Discord and juyiam).",
        ],
      },
      {
        title: "Closer to Arc",
        // no clip: many small details, each a few pixels
        items: [
          "With no tab open, the sidebar’s address field shows a magnifier and “Search...”, in Arc’s medium weight, and so does the empty toolbar (#1400, Abrar Zha, with Pedro Calogero).",
          "The command bar, its search rows, the Little Window and the find bar draw Arc’s short-handled magnifier (#1441, Abrar Zha).",
          "The toolbar’s and sidebar’s ← → ↻ are Arc’s size and weight, smaller in a narrow sidebar, where a floating one sits them nearer the edge (#1463, Abrar Zha).",
          "On a dark space, a page’s address is dim (#1397, Abrar Zha) and the open favorite’s tile is light, in its icon’s colour (#1396, Abrar Zha).",
          "An opaque theme shifts when its window goes inactive (#1401, manonstreet).",
          "The find bar’s ✕ takes clicks in Arc’s 26 pt square, with its faint fill under the pointer, and ⌘F with a word selected opens the bar searching it.",
          "Every Space choice shows the Space’s icon, the Tabs Open in command included (#1455, Dom Bavetta).",
          "⌥⌘← on the first space goes round to the last one (#1408, Mateusz Major).",
          "With no grain, the theme editor’s dial is an empty ring (#1304, Abrar Zha).",
        ],
      },
      {
        title: "Fixes",
        // no clip: fixes, most need a real site, a second app or another display
        items: [
          "⌘W, tab after tab, walks back through the tabs you were on before, past the ones already closed, as Favorites do (#1443, mufaaf).",
          "spotify.com typed in plays in Safari’s engine instead of skipping every track (#1437, Charles), SoundCloud’s protected tracks play (#1447, bren), the sidebar player shows the track’s own time (#1448, Aurélien Allienne), and pages in Safari’s engine go light again when the Mac does (#1449).",
          "Double-clicking a favorite to go back to its page after signing in also closes the sign-in Peek (#1460, GeneralGiggles on Discord).",
          "The command bar closes when a shortcut moves to another tab (#1428), and leaves the keys to an app you switch to right after opening it (#1427, both Luis Felipe Zaguini); it opens with no jitter (#1442, Abrar Zha) and follows a space switch (#721, Md Rubel Amin).",
          "A running download shows its speed on hover (#1172, Birol Sevim), and one a download manager extension takes over leaves the list; Free Download Manager connects without an import (#1382, GreyHuu).",
          "Space swipes no longer flash the old or new theme (#1403, golfettina), the floating sidebar stays opaque through them with Translucent sidebar off (#1404 and #1281, golfettina), and it keeps its blur on a busy Mac instead of turning grey (#1461).",
          "A click on Picture in Picture no longer brings Settings up over the app you’re in (#1411, Nikita Sirovskiy; #1416, Pedro Calogero), or pulls the browser window onto AeroSpace’s workspace (#1462, Felix Grassl).",
          "A password manager’s “Sign in with a passkey” keeps its popup open (#1464, Ruona Matthew), and a page an extension’s window hands to a tab draws where its tab is (#1431, 0xJeu).",
          "A split’s late page title also names the ⌘-click group around it (#1339, cysazi; #1406, Toni Biočić).",
          "A “Leave site?” answer stays with its page, an archived tab forgets its video engine choice, and a page Chromium closes first clears its tab (#1413, #1414, #1415, Dom Bavetta).",
          "A relaunch into full screen keeps the title bar hidden (#1394, johanliebertness1-pixel).",
          "A page that says it’s English but isn’t no longer offers a translation (#310, Artik).",
          "Safe Browsing updates its lists at launch only once a day (#1444).",
          "Opening the command bar while an open or save panel is up no longer quits Cra.",
          "Agents: page_screenshot can return unscaled images, and page_mock answers a local site’s requests with test data (#1438, #1439, gwsbhqt).",
        ],
      },
    ],
    changes: {
      added: [
        "Unread dots on Gmail, X, WhatsApp and Messenger favorites",
        "Reveal Current Tab on ⌃Space (#1387)",
        "Split View: Swap Panes, drag a pane to swap, 50/50 snap (#1417)",
        "Window full screen: Arc’s Esc hint, Esc leaves in two presses (#1398)",
        "Settings ▸ Icon: a mark on a background (#1399)",
        "Full-screen videos in their own Space, Haptic feedback when switching spaces, Show a toast when tabs are archived, Stretch the last row of favorites, Site icons on folders",
      ],
      changed: [
        "⌘W walks back through the tabs shown before (#1443)",
        "Arc’s magnifier, “Search...” placeholder and navigation glyphs (#1400, #1441, #1463)",
        "Less GPU for an idle window (#1068)",
      ],
      fixed: [
        "Spotify, SoundCloud and the sidebar player in Safari’s engine (#1437, #1447, #1448)",
        "The command bar after a shortcut or an app switch (#1427, #1428)",
        "Space swipe flashes and the floating sidebar (#1403, #1404, #1461)",
        "Picture in Picture clicks (#1411, #1462)",
        "A crash opening the command bar over an open or save panel",
      ],
    },
  },
  {
    version: "0.1.69",
    date: "2026-12-08",
    title: "Passkeys from iCloud Keychain",
    lede: "Sign in with the passkeys you already keep in iCloud Keychain. Apple gave Cra the permission a browser needs for them, so a site that asks for a passkey now opens macOS’s own sheet, with the Passwords app, 1Password and your other passkey apps.",
    summary:
      "0.1.69 brings the passkeys you keep in iCloud Keychain to Cra. Apple granted Cra the permission browsers need for them, so a site that asks for a passkey opens macOS’s own sheet with the Passwords app, 1Password and the other passkey apps on your Mac, and Settings ▸ Privacy ▸ Passkeys shows whether Cra may use them. Page notifications reach Macs that ran 0.1.65 to 0.1.67 again, the theme editor’s appearance glyphs move and its empty controls look as in Arc, and stacking panes in a split is on by default. Thank you, Haoyang Wu, Brady Sewall, Elia Orsini, Ragul Sundaram, Yusril Muttaqien, hnaandrianaivo-lab, manonstreet, Jayant Yadav and Joyce, for the reports and ideas, and everyone who asked Apple to put Cra on its list of browsers.",
    sponsors: [{ login: "joodaloop", name: "Judah" }],
    highlights: [
      {
        title: "Passkeys from iCloud Keychain",
        lead: true,
        body: "Websites in Cra can now use the passkeys you keep in iCloud Keychain, the same ones Safari and your iPhone sign in with. When a site asks for a passkey, macOS’s own sheet opens: pick one from the Passwords app, 1Password or another passkey app, confirm with Touch ID, and you’re signed in. A new passkey can be saved there too, so it follows you to your other Apple devices. The first time, macOS asks whether Cra may use your passkeys; Settings ▸ Privacy ▸ Passkeys shows the answer and asks again, or opens System Settings where it can be changed. A browser needs a permission from Apple for all this. Cra asked for it on 27 October and got it on 8 December, the day Apple also added Cra to its list of browsers, which the iCloud Passwords extension checks before it connects to the Passwords app (#188, Haoyang Wu and Brady Sewall; #437, Elia Orsini). Security keys, your phone’s QR code and the passkeys in Cra’s own profile work as before.",
        // no clip: this Mac's management profile turns off AutoFill Passwords and Passkeys, so macOS offers no iCloud Keychain here to film
      },
      {
        title: "The theme editor moves as in Arc",
        body: "The chosen appearance glyph moves on its own, as Arc’s does: Auto’s sparkles and the moon’s stars twinkle one after another, and the sun turns (#1220, manonstreet). With no colour picked, the slider and the dial look empty, the wave one light tone and the dial an empty ring (#1214, manonstreet).",
        media: {
          src: "/releases/0.1.69/theme-editor.mp4",
          poster: "/releases/0.1.69/theme-editor.jpg",
          alt: "In the Studio space, the theme editor is open beside the sidebar with Light chosen and its sun slowly turning; pressing − twice removes both colours, and the editor says “Tap to pick a color for this space” with the slider’s wave in one light grey tone and the dial an empty ring; picking the blue swatch lights the wave and the dial again; pressing Auto turns the space dark and Auto’s three sparkles shrink and spring back one after another; pressing the moon keeps it dark and the moon’s two stars twinkle in turn",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Fixes",
        items: [
          "Pages notify again on Macs that ran Cra 0.1.65 to 0.1.67, where macOS went on turning their banners away after 0.1.68; the first time a page notifies, macOS asks once (#1310, Ragul Sundaram, Yusril Muttaqien and hnaandrianaivo-lab).",
          "Stack panes in a split is on by default, and turns on once for anyone coming from 0.1.68; turned off in Settings ▸ Links ▸ Split View, it stays off.",
          "On macOS 27, the split menu’s Layout rows show their pictures, which macOS 27 hid (Joyce).",
          "A new window from one in full screen, with its sidebar held out, no longer shows the sidebar’s buttons, and on macOS 27 puts the sidebar at the screen’s edge (#1318, Jayant Yadav).",
          "Answering an alert from a frame its page had already removed no longer quits Cra.",
        ],
      },
    ],
    changes: {
      added: [
        "Passkeys from iCloud Keychain and other passkey apps through macOS’s sheet, Settings ▸ Privacy ▸ Passkeys (#188)",
        "Theme editor: the chosen appearance glyph moves as in Arc (#1220)",
      ],
      changed: [
        "Stack panes in a split is on by default",
        "Theme editor: with no colour, the slider and dial look empty as in Arc (#1214)",
      ],
      fixed: [
        "Page notifications on Macs that ran 0.1.65 to 0.1.67 (#1310)",
        "The split menu’s Layout pictures on macOS 27",
        "The floating sidebar of a new window going into full screen (#1318)",
        "A crash answering an alert from a removed frame",
      ],
    },
  },
  {
    version: "0.1.68",
    date: "2026-12-08",
    title: "Stacked splits, Capture in Portrait Mode, Dark websites",
    lede: "A split can stack panes on top of each other, Capture in Portrait Mode frames a page the way Arc does, and Dark websites draws light-only pages dark.",
    summary:
      "0.1.68 lets a split stack panes and picks its layout from named pictures, brings Arc’s Capture in Portrait Mode popover, and adds Dark websites for pages that only come in light. Settings has a Web engine menu, Favorites per row and Attach popups to their icon, Standard ad blocking takes YouTube’s ads out, and page notifications arrive again. Thank you, golfettina, Toni Biočić, 0xJeu, Myron, Pedro Calogero, Roman Borodavkin, gwsbhqt, Dom Bavetta and Félix Legrelle, for the pull requests; and cysazi, 0xJeu, Myron, Birol Sevim, shoeipikaia, Adarsh V, Félix Legrelle, that1keroppi, snecserc, takboo and everyone below, for the reports and ideas.",
    sponsors: [{ login: "Czeresnioch", name: "Czeresnioch" }],
    highlights: [
      {
        title: "Stacked splits",
        body: "Turn on Settings ▸ Links ▸ Split View ▸ Stack panes in a split, and a tab dropped on a pane’s top or bottom quarter stacks there, with the drop region saying where it goes. A pane’s split menu lists the layouts as named rows with a picture each, and with a split on screen, a tab outside it waits for the release, so a drag can aim at the split (after a split Joyce sent on X).",
        media: {
          src: "/releases/0.1.68/split-stacks.mp4",
          poster: "/releases/0.1.68/split-stacks.jpg",
          alt: "With a split of Wikipedia’s Web browser page and Linear’s changelog on screen, the Instrument Serif – Google Fonts tab is dragged from the sidebar onto the bottom of the Wikipedia pane, where the region says “Add Bottom Split”, and it stacks under Wikipedia; then the Wikipedia pane’s Split View Options button opens a menu whose Layout section lists the layouts with a picture each, and choosing One Left, Two Stacked puts Wikipedia on the left at full height with the other two stacked on the right",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Capture in Portrait Mode",
        body: "Arc’s portrait capture: a popover with a preview of the page in a frame, the site’s colour or a colour slider or your wallpaper behind it, and a copy button. The developer bar has Capture Window and Capture between Copy Link and the DevTools buttons, as Arc’s does (#1295, Butanediol2 on X).",
        media: {
          src: "/releases/0.1.68/portrait-capture.mp4",
          poster: "/releases/0.1.68/portrait-capture.jpg",
          alt: "On crabrowser.app in Developer Mode, the developer bar’s Capture in Portrait Mode button opens a popover under it with a framed preview of the page on the site’s blue; the colour slider is dragged to orange and then teal and the preview’s background follows, the wallpaper button puts the desktop picture behind it, and the blue dot brings back the site’s colour",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Dark websites",
        body: "Settings ▸ General ▸ Pages ▸ Dark websites, off by default: while websites are dark, a page that only comes in light is drawn dark too (discussion #751, that1keroppi and snecserc).",
        media: {
          src: "/releases/0.1.68/dark-websites.mp4",
          poster: "/releases/0.1.68/dark-websites.jpg",
          alt: "With websites dark, Hacker News is open beside Settings ▸ General ▸ Pages; turning on Dark websites draws the light Hacker News page dark at once, turning it off makes it light again, and turning it on darkens it again, without a reload",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Pick the web engine",
        body: "Settings ▸ General ▸ Web engine picks Chromium, the default, or WebKit, Safari’s engine, for every page. Netflix and the other streaming sites still open on WebKit either way.",
        media: {
          src: "/releases/0.1.68/web-engine.mp4",
          poster: "/releases/0.1.68/web-engine.jpg",
          alt: "In Settings ▸ General ▸ Web engine, the Engine menu opens with Chromium (checked) and WebKit, each with its logo; picking WebKit changes the menu to WebKit and the description to “Pages open in WebKit, Safari’s engine. Extensions don’t run there.”",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "YouTube without ads",
        body: "Ad blocking’s Standard level now takes YouTube’s ads out, as Brave does by default, and the videos after the first play without them, on Strict too (asked on X by chanankrivisky).",
        // no clip: an ad that isn't there doesn't film
      },
      {
        title: "Favorites per row",
        body: "Settings ▸ General ▸ Sidebar ▸ Favorites per row puts up to 8 favorites side by side, as small squares past Arc’s 4, as many as the sidebar is wide enough for (Abid on Discord).",
        media: {
          src: "/releases/0.1.68/favorites-per-row.mp4",
          poster: "/releases/0.1.68/favorites-per-row.jpg",
          alt: "With Settings ▸ General open beside the sidebar, the Favorites per row slider is dragged from 4 to 8 one step at a time, and the sidebar’s eight favorites go from two rows of four to five and then six small squares in a row, as many as the 260 pt sidebar fits",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "More",
        items: [
          "Settings ▸ Extensions ▸ Popups ▸ Attach popups to their icon: an extension’s popup opens as a popover with an arrow at its button (#1379).",
          "Traffic lights are drawn as in Apple’s apps: in colour while the window is in use, grey while it isn’t, in the floating sidebar too (#1321, Birol Sevim).",
          "The command bar’s list follows two fingers on the trackpad point by point, a scroll leaves the selection alone, and Settings sets how many Recent tabs and Results it lists (#1333, shoeipikaia).",
          "Settings ▸ Privacy ▸ Translate with Google, off by default, and pages translated on the Mac show their first words at once (#1311, Satoshi Morita).",
          "Settings ▸ General ▸ Sidebar player turns off the now-playing card at the foot of the sidebar (#1317, Tarık Kavaz).",
          "The address sits in the middle of the toolbar, as Arc’s does (#1357, Jess).",
          "On a Developer Mode page, the narrow header’s ••• lists Force Reload and Clear Cookies, as Arc’s does (discussion #1336, Mateusz Major).",
          "⇧⌘T in an Incognito window brings back the tab closed there (#1369, Adarsh V).",
          "A pinned tab’s sign-in pop-up, such as Colab’s Mount Drive, opens in a Peek and keeps its opener (#1371, Adarsh V).",
          "Rename… on a Favorite opens Arc’s Rename Tab… dialog (#1372, cysazi).",
          "Importing from Zen or Firefox brings what you typed in their address bar, so ⌘T completes as it did there (#1341, that1keroppi), and the import list starts with the browsers people move from most.",
          "Swiping into the Library from a hidden sidebar takes the window controls along (PR #1323, golfettina), and a space’s Dock icon and empty-page tint follow a trackpad swipe (PR #1342, golfettina).",
          "Duplicate gives a group’s copy an icon of its own (PR #1350, Toni Biočić).",
        ],
        // no clip: small changes, several need a second app or a trackpad
      },
      {
        title: "Battery",
        items: [
          "A page is no longer captured again each time an ad or a widget frame loads, and a Peek or Little Window reads its bar colour once per page (#1366, PRs #1367 #1370, Myron).",
          "A favicon reported again with the same pixels isn’t stored or drawn again (#1374, PR #1375 Myron, PR #1380 Pedro Calogero).",
          "A tab’s page history isn’t written again when it didn’t change (#1383, PR #1384, Myron).",
        ],
        // no clip: nothing on screen changes
      },
      {
        title: "For agents",
        items: [
          "page_styles takes box: true for box-model geometry, windowless pages take a colour scheme, and tab_open and page_navigate can capture the network from the first request (PRs #1315 #1316 #1320, gwsbhqt).",
          "A full-page page_screenshot of the tab on screen no longer leaves the page small in a corner (#1180, takboo and Toni Biočić).",
          "A clean windowless tab has no site notes, and one damaged value in mcp.json no longer opens every profile to agents (#1362 #1361, 0xJeu).",
          "A Meet call still opens automatic Picture in Picture after an agent took a page snapshot (PR #1356, Roman Borodavkin).",
        ],
        // no clip: agent tools have no window of their own to film
      },
      {
        title: "Fixes",
        items: [
          "Pages can send notifications again, and tabs whose site may notify, like Slack and Gmail, stay awake (#1310, Ragul Sundaram and hnaandrianaivo-lab).",
          "New Group with Tab and ⌘-click groups work on a split view (#1338 #1339, cysazi; PR #1352, Toni Biočić), and a ⌘-click group with a folder inside stays (PR #1377, Toni Biočić).",
          "The tab card’s Split View works on a tab opened from the keyboard (PR #1348, Toni Biočić).",
          "Sync keeps profiles, a link group’s new name and Default’s name changed on this Mac (#1359, PR #1363, 0xJeu).",
          "Settings ▸ Shortcuts records ⌫ and ⌦ with ⌘, ⌃ or ⌥ (#1360, PR #1364, 0xJeu).",
          "Rapid clicks on a closing tab’s × close the tab that slid under the pointer (#1347, PR #1351, Dom Bavetta).",
          "A page’s full screen in a window that is already full screen shows no “press ⎋” toast (#1373, shoeipikaia; PR #1376, Pedro Calogero).",
          "⌘N from a full-screen window on macOS 27 opens its window full screen on the active Space (#1289, mick-rudolph).",
          "The floating sidebar lies on the docked sidebar’s ground on macOS Dark (#1304, Abrar Zha), and shows the URL field’s buttons the whole time it is out (#1331, Félix Legrelle).",
          "The theme editor opens a space imported from Arc on Arc’s own dots (#1330, Félix Legrelle), and onboarding’s import lists start below their fade (PR #1329, Félix Legrelle).",
          "A short sidebar list has no scroller with Show scroll bars: Always, and a space swipe hides it (#1319, Birol Sevim).",
          "StopTheMadness Pro’s extension reaches its Mac app (#1328, robert.aft on Discord).",
          "A page an extension opens in its own window draws in its Cra tab, and its USB, HID and serial chooser opens (#1269 #1354, 0xJeu).",
          "A click in an extension’s side panel leaves the page beside it the active tab, so Muse sees it (#1182, takboo).",
          "An extension’s popup on a WebKit page opens at its own width, not a sliver (#1378).",
          "Dropbox’s Print in a Little Window prints instead of reloading (#1335, nvestor on Discord).",
          "A link dropped from another app brings Cra forward in the same cases as Arc (#1332, Ethan Doh).",
          "The Cra Updated card’s links go through Air Traffic Control (#1334, cysazi).",
          "A search typed in a new window’s command bar opens there, and that window stays in front (#1343, big_lofi007 on Discord).",
          "chrome://history no longer shows a Sync history card that led to a Google 404 (#1344, Brandon Williams).",
          "Boosts’ Zap works on YouTube, Gmail and Meet (#1346, Nikita Sirovskiy).",
          "A Meet call opens automatic Picture in Picture on a switch to a space with another profile’s page on screen (#1044, Brady Sewall).",
          "With the toolbar off, the loading bar takes the tab’s bar colour, so it shows on any Mac (#548, kcussiefil).",
          "Two open folders one after the other have room between their cards (#971, Abhishek Kanani), and ⌘W on a Favorite playing sound stops it again.",
          "Cra’s iCloud sync data is app data, no longer a Cra folder in iCloud Drive (#1368, Falchion).",
          "Three crashes on quit and on update fixed, and Chromium’s DevTools replies are handled on the main thread (PR #1386, Roman Borodavkin).",
        ],
      },
    ],
    changes: {
      added: [
        "Stacked splits, Capture in Portrait Mode (#1295), Dark websites (discussion #751), Web engine menu, YouTube ads on Standard",
        "Favorites per row, Attach popups to their icon (#1379), Translate with Google (#1311), Sidebar player switch (#1317), agent tool options (PRs #1315 #1316 #1320)",
      ],
      changed: [
        "Traffic lights as in Apple’s apps (#1321), command bar scrolling and rows (#1333), centred address (#1357), Developer Mode rows (discussion #1336)",
        "Incognito ⇧⌘T (#1369), sign-in pop-ups in a Peek (#1371), Zen and Firefox typed history (#1341), battery (#1366 #1374 #1383)",
      ],
      fixed: [
        "Page notifications (#1310), split groups (#1338 #1339), Sync merges (#1359), delete shortcuts (#1360), rapid closes (#1347), full screen (#1289 #1373)",
        "Floating sidebar (#1304 #1331), extensions (#1182 #1269 #1328 #1354 #1378), Little Window Print (#1335), Zap (#1346), Meet (#1044), three crashes",
      ],
    },
  },
  {
    version: "0.1.67",
    date: "2026-12-07",
    title: "cra in your terminal, more folder icons, Arc’s textures",
    lede: "Agents that can run commands but not MCP servers drive Cra with the cra command, folders take an emoji or a symbol Apple Intelligence picks, and the theme editor has Arc’s sand, denim and tweed.",
    summary:
      "0.1.67 adds cra, a command that runs Cra’s agent tools from a shell, so an agent that may run commands but not MCP servers can open tabs and read pages; agents can also open Cra hidden when it isn’t running, size their windowless pages and give them a clean profile. More folder icons lets a folder take an emoji, its icon replace the folder, and Apple Intelligence suggest symbols. The theme editor’s grain dial picks Arc’s textures, Send anonymous data to Cra turns off everything Cra sends with one switch, and Cra ▸ Share Cra sits where Arc’s menu has Share Arc. Thank you, Toni Biočić, golfettina, Ruona Matthew and Pedro Calogero, for the pull requests; and tbkbossswaglord, bowhead, HamedH1999, Birol Sevim, Gulshan Kumar, Ethan Doh, Francesco Lucarelli, Abrar Zha, Judah, EzraNz, kattza and 0xJeu for the reports and ideas.",
    sponsors: [
      { login: "ivncarfax", name: "ivncarfax" },
      { login: "bakari45", name: "bakari45" },
    ],
    highlights: [
      {
        title: "cra in your terminal",
        body: "Some agents may run commands but not MCP servers. For them, cra runs Cra’s agent tools from a shell: cra tab_open url=…, cra page_read tabId=…, cra tools to list them and cra help <tool> for one. Commands one after another share a session for 30 s, so a page one opens is there for the next. Settings ▸ Agents ▸ Command line installs cra and a skill for Claude Code, Codex and Cursor, and the first command still waits for your Allow. When Cra isn’t running, cra opens it hidden and Cra quits again once the agent is done (asked on X by tbkbossswaglord).",
        // no clip: a command in a terminal; the page it opens is an ordinary tab
      },
      {
        title: "More folder icons",
        body: "Settings ▸ General ▸ Sidebar ▸ More folder icons, off by default: a folder’s Change Icon… offers emoji too, Replace Folder lets the icon take the folder’s place instead of sitting inside it, and with Apple Intelligence on your Mac a row of symbols that fit the folder’s name and tabs (PR #1290, Toni Biočić; discussion #915, bowhead).",
        media: {
          src: "/releases/0.1.67/folder-icons.mp4",
          poster: "/releases/0.1.67/folder-icons.jpg",
          alt: "Cra’s home page is open in the Studio space with More folder icons on. A right-click on the Reading list folder opens its menu, and Change Icon… opens the Emoji | Icon picker with Inside Folder | Replace Folder at its foot. “books” is typed in its search and 📚 is the only result. Replace Folder is clicked, then 📚: the picker closes and the books stand in the folder’s place in the sidebar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s textures in the theme editor",
        body: "A press on the grain dial’s centre goes from fine grain to sand to denim, as in Arc, and a drag still sets how much. A theme brought over from Arc keeps its texture, tweed too (#1293, bowhead). The theme editor now opens at the height of the click that opened it, as Arc’s does (#1196, Birol Sevim).",
        media: {
          src: "/releases/0.1.67/theme-textures.mp4",
          poster: "/releases/0.1.67/theme-textures.jpg",
          alt: "Cra’s home page is open in the Studio space and the theme editor opens beside the sidebar, with its colour pad, the swatches, the intensity slider and the grain dial. The pointer goes to the dial’s centre and presses it three times: its centre and the sidebar behind change from fine grain to sand to denim and back to fine grain",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Share Cra",
        body: "Cra ▸ Share Cra sits under Settings…, where Arc’s menu has Share Arc, and the command bar finds it by its name, “invite” or “gift”. It opens Share Cra with a Friend, whose link now goes to crabrowser.app’s page for moving from Arc. Cra sends nothing itself.",
        media: {
          src: "/releases/0.1.67/share-cra.mp4",
          poster: "/releases/0.1.67/share-cra.jpg",
          alt: "Cra’s home page is open in the Studio space. ⌘T opens the command bar and “invite” is typed: Share Cra is the first row, and Return opens the Share Cra with a friend sheet over the window, with the Cra logo, a ticket holding the message and the crabrowser.app/move-from-arc link, a green COPY LINK button the pointer rests on, and Share… under it. Esc closes the sheet",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "For agents",
        items: [
          "The MCP bridge opens Cra hidden when it isn’t running, and nothing while Allow local agents to control Cra is off; a Cra an agent opened quits once agents are done, unless you start using it (PR #1299, Ruona Matthew).",
          "Windowless pages take a size, and one can use a clean profile of its own (PR #1299, Ruona Matthew).",
          "The Agents card names each allowed agent once, newest first, at most four.",
        ],
        // no clip: agent tools have no window of their own to film
      },
      {
        title: "More",
        items: [
          "Settings ▸ Privacy ▸ Send anonymous data to Cra: off, Cra sends no daily check-in, no usage stats and no crash reports, whatever the rows below say (discussion #1282, HamedH1999).",
          "A link dropped on a window with no page opens in a new tab there, as in Arc (#1296, Ethan Doh).",
          "A video playing goes to Picture in Picture when AeroSpace switches to another workspace, and comes home when it switches back (PR #1300, Pedro Calogero).",
          "Picture in Picture is one window at a time across engines: a video from a Safari’s-engine tab and one from a Chromium tab no longer float side by side; the newer replaces the older (#1309, Gulshan Kumar).",
          "A space’s tint stays continuous through space swipes, and a Library opened from the hidden sidebar docks the tab sidebar in place, as in Arc (PRs #1254 #1303 #1305, golfettina).",
        ],
        // no clip: small changes; the swipes and Picture in Picture need a second app or a trackpad on film
      },
      {
        title: "Fixes",
        items: [
          "⇧-click on a link in an incognito window opens it in a new incognito window again (#907, EzraNz).",
          "A page an extension opens in its own window draws in its Cra tab (#1269, 0xJeu).",
          "Kagi’s private session link stays when the Kagi Search extension’s provider takes the default’s place (#1297, Francesco Lucarelli).",
          "An open tab picked in Add Split View’s command bar fills the empty pane again (#645, kattza).",
          "The open row is white again on a light theme (#831, Judah).",
          "The floating sidebar’s traffic lights stay in its top row when a screen recording starts (#1306, Abrar Zha).",
          "Tab into a site search in the command bar no longer leaves a second frame of the bar behind (#1302, Birol Sevim).",
          "A page script run without a click on Safari’s engine no longer crashes Cra.",
        ],
      },
    ],
    changes: {
      added: [
        "cra command line for agents, More folder icons (PR #1290), Arc’s textures in the theme editor (#1293), Cra ▸ Share Cra",
        "Send anonymous data to Cra (discussion #1282), windowless page size and clean profile (PR #1299), link drop on an empty window (#1296)",
      ],
      changed: [
        "The bridge opens Cra hidden (PR #1299), theme editor at the click (#1196), one Picture in Picture across engines (#1309), AeroSpace workspaces (PR #1300)",
        "Space tint through swipes and Library docking (PRs #1254 #1303 #1305)",
      ],
      fixed: [
        "Incognito ⇧-click (#907), extension windows (#1269), Kagi link (#1297), Add Split View (#645), light-theme row (#831)",
        "Traffic lights while recording (#1306), command bar Tab (#1302), a WebKit crash",
      ],
    },
  },
  {
    version: "0.1.66",
    date: "2026-12-06",
    title: "Your own tab groups, a tab card on hover, a smaller and faster Cra",
    lede: "Make your own groups in Today with a full group menu, see a tab’s card when the pointer rests on it, and download a Cra a third smaller that runs pages faster.",
    summary:
      "0.1.66 lets you make your own groups in Today on Open folders on cards: a tab’s menu makes a group in its place, a group holds another group and shows its icon or its site’s logo, and a group has a menu of its own. Max can give a new group a colour and an emoji from its pages, with Apple Intelligence on your Mac. Tab card on hover shows a tab’s name, site and buttons, Cra.dmg went from 195 to 137 MiB, and pages run Speedometer 3.1 about 10 % faster. Pinned tabs can load as Cra opens, the hidden sidebar can come out without waiting, and agents get page_styles, page_network details and their own windowless pages. Thank you, Toni Biočić, Shirish Pothi, gwsbhqt, Stock Value, Abrar Zha, ProTimmy, Benjamin Steinig, Robert Jandow and Roman Borodavkin, for the pull requests; and Neranjana Prasad, lynolynx, johanliebertness1-pixel, kcussiefil, Gulshan Kumar, mick-rudolph, Francesco Lucarelli, Omer Moskowitz, 0xJeu, manonstreet, Birol Sevim, Brady Sewall and EPIC Cy for the reports and ideas.",
    sponsors: [{ login: "loeffelandi", name: "Andreas Schäfer" }],
    highlights: [
      {
        title: "Your own tab groups",
        body: "On Open folders on cards, a tab’s menu has New Group with Tab and Move to Group ▸, and picked tabs become New Group with N Tabs. The group takes the tab’s place in Today, its name ready to type, and ⌘Z right after puts it back. A group can hold another group, shows the icon picked with Change Icon… or its first site’s logo, and its menu has colours, Rename…, Pin, New Tab in Group, Separate Tabs, Duplicate, Copy All Links, Share Group… and Close. Its ✕ asks a page with unsaved work first, and one ⇧⌘T brings the whole group back (PRs #1260 #1288, Toni Biočić).",
        media: {
          src: "/releases/0.1.66/tab-groups.mp4",
          poster: "/releases/0.1.66/tab-groups.jpg",
          alt: "Cra’s home page is open in the Studio space with Open folders on cards on. A right-click on the Instrument Serif tab in Today opens its menu and New Group with Tab is picked: Group 1 takes the tab’s place with its name ready to type, and “Design” is typed. A right-click on the OKLCH tab and Move to Group ▸ Design moves it into the group. A right-click on the group opens the group menu, with its colours above Rename…, Change Icon…, Pin, New Tab in Group, Separate Tabs and Duplicate, and a click on the purple swatch tints the group purple",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Colour and emoji for new groups",
        items: [
          "Max ▸ Add color to new tab groups gives a group that first holds two or more sites one of the group colours, picked from its pages by Apple Intelligence on your Mac, and ignores a site a loading or background tab has left (PRs #1259 #1286, Toni Biočić).",
          "Max ▸ Add emoji to new tab groups gives such a group one emoji from its tab titles. Both are off by default (PR #1287, Toni Biočić).",
        ],
        // no clip: Apple Intelligence's picks differ from run to run and the clip copy isn't signed for it; the group itself is in the clip above
      },
      {
        title: "Tab card on hover",
        body: "Settings ▸ General ▸ Sidebar ▸ Tab card on hover shows a tab’s card when the pointer rests on its row: its name, its site, and Pin, Add to Favorites, Split View and Ask on Page. Off by default, as Arc has no card (PR #1262, Toni Biočić).",
        media: {
          src: "/releases/0.1.66/tab-card.mp4",
          poster: "/releases/0.1.66/tab-card.jpg",
          alt: "Cra’s home page is open in the Studio space with Tab card on hover on. The pointer rests on Hacker News, Are.na, Instrument Serif and OKLCH in turn, and beside each row a dark card shows the tab’s name, its site under it and buttons for Pin, Add to Favorites and Split View; the longer names take two lines and a taller card",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Smaller and faster",
        items: [
          "Cra.dmg is 137 MiB instead of 195, and updates are smaller too: the disk image is compressed with LZMA, Sparkle carries only your Mac’s CPU, and files Cra never loads are left out (PR #1246, Shirish Pothi).",
          "Cra watches a page for videos only once one plays there, so pages that build and tear down many elements run faster: Speedometer 3.1 about 10 % higher (PR #1265, Shirish Pothi).",
        ],
        // no clip: a smaller download and a faster benchmark have nothing to film
      },
      {
        title: "For agents",
        items: [
          "page_styles reads an element’s computed styles and the CSS rules behind them (PR #1271, gwsbhqt).",
          "page_network looks up one request by id, filters by resource type, and can include request and response bodies, with secrets taken out (PR #1274, gwsbhqt).",
          "Each agent has its own eight windowless pages, so one agent’s pages no longer use up another’s (PR #1272, Stock Value).",
          "A stroke’s press counts as pointerdown in page_drag’s trusted events, not only mousedown (#1251, 0xJeu).",
          "Mark in the sidebar ▸ Glow around the row replaces Ring around the icon: a soft, colourful glow round the agent’s row (discussion #1227, Toni Biočić).",
        ],
        // no clip: agent tools have no window of their own to film
      },
      {
        title: "More",
        items: [
          "Settings ▸ General ▸ Load pinned tabs when Cra opens loads every Favorite and pinned tab behind the open tab, one at a time, once the windows are up. Off by default, as Arc loads a pinned tab when you open it (#1283, Neranjana Prasad).",
          "Settings ▸ General ▸ Sidebar ▸ Show the hidden sidebar without waiting brings the hidden sidebar out as the pointer reaches the edge, as Zen does, without Arc’s 0.1 s wait. Off by default; with Arc’s wait, the sidebar now comes out the moment it ends (#1229, lynolynx).",
          "Settings ▸ General ▸ Floating sidebar outline turns off the floating sidebar’s edge line (#1277, johanliebertness1-pixel; PR #1278, Abrar Zha).",
          "Settings ▸ General ▸ Show the Reader button puts Reader’s button in the toolbar, between the extensions and Split View. Off by default; ⌥⌘R, the View menu and the command bar still open Reader (#1253).",
          "With Kagi as a profile’s engine, Settings ▸ Profiles takes Kagi’s private session link, so the profile’s incognito windows search signed in (#1284, Francesco Lucarelli).",
          "A GitHub live folder has Pull Requests ▸ Single Sign-On ▸ Required, as in Arc: unticked, organisations behind SSO no longer hold the folder back (#1279, Omer Moskowitz).",
          "Proton Pass’s extension finds the desktop app, so its biometric unlock can appear (#1285, Francesco Lucarelli).",
          "One letter in the command bar completes a site you often type, as Arc does, and typing on keeps it (#1244, Benjamin Steinig).",
          "Focus on a Space comes first when the text names it, also before a tab’s address, and “lo s” finds LONG SPACE NEME (PR #1257, Toni Biočić).",
          "Settings’ search field has the keyboard as Settings opens (PR #1255, Roman Borodavkin).",
        ],
        // no clip: settings and small changes with nothing new to look at beyond the clips above
      },
      {
        title: "Fixes",
        items: [
          "Back and Forward bring back the title of the page the tab returns to (PR #1245), and a page a site opens with pushState no longer takes the title of the page before it in the tab’s history (PR #1247), ProTimmy.",
          "A window an extension opens with a real page in it, such as Trezor Connect’s, stays open while its page is a Cra tab, so the extension can find it (#1269, 0xJeu).",
          "A click on a Picture in Picture window no longer takes you back to Cra’s full-screen Space (#1275, kcussiefil), and ⌘Tab back to Cra in full screen brings its Space back and the video home (#1280, Gulshan Kumar).",
          "⌘N from a window in full screen opens the new window in full screen once, not as a window-sized window in a black Space on macOS 27 (#1289, mick-rudolph).",
          "On Open folders on cards, the cards follow a resize of the sidebar (#1266, PR #1267, Toni Biočić; EPIC Cy on Discord).",
          "A page that fails to load keeps the tab’s name, as in Arc (PR #1263), and a tab that sleeps, plays sound or ends a call in one window updates its row in every window (PR #1261), Toni Biočić.",
          "On Safari’s engine, a ⌘-click from a tab in a group opens at the group’s top or end, as on Chromium (PR #1256, Toni Biočić).",
          "Max ▸ Notify Me reads a discount badge such as −40 % as the discount (PR #1252, Robert Jandow).",
          "The theme editor’s slider and dial no longer move with no colour on the pad (#1214), and Site Control Center’s buttons grow under the pointer, as Arc’s do (#1215), manonstreet.",
          "Hide from Arc on the download bin’s download takes the bin off the Library button at once (#1172, Birol Sevim).",
          "The sidebar player’s card keeps its blur as it opens and folds in the auto-hiding sidebar (#1276, kcussiefil).",
          "Cra’s log says whether a call’s Picture in Picture window opened and when it closed (#1044, Brady Sewall).",
          "Two crashes: Chrome loading its System profile for the profile picker, and an agent that starts Cra’s MCP bridge inside its own sandbox.",
        ],
      },
    ],
    changes: {
      added: [
        "Your own tab groups (PRs #1260 #1288), Add color and emoji to new tab groups (PRs #1259 #1286 #1287), Tab card on hover (PR #1262)",
        "Load pinned tabs when Cra opens (#1283), Show the hidden sidebar without waiting (#1229), Floating sidebar outline (#1277), Reader button setting (#1253)",
        "Kagi private session link (#1284), live folders SSO switch (#1279), page_styles and page_network details (PRs #1271 #1274)",
      ],
      changed: [
        "Cra.dmg 195 → 137 MiB (PR #1246), Speedometer 3.1 +10 % (PR #1265), eight windowless pages per agent (PR #1272)",
        "One letter completes a site (#1244), a named Space first in the command bar (PR #1257), Glow around the row (discussion #1227)",
      ],
      fixed: [
        "Tab titles on Back/Forward and pushState (PRs #1245 #1247), extension windows (#1269), Proton Pass (#1285)",
        "Picture in Picture and full screen (#1275 #1280 #1289), cards on resize (#1266), failed page name (PR #1263), rows in every window (PR #1261)",
        "Theme editor (#1214), Site Control Center (#1215), download bin (#1172), player card (#1276), Notify Me badge (PR #1252), two crashes",
      ],
    },
  },
  {
    version: "0.1.65",
    date: "2026-12-05",
    title: "Reader, Translate on your Mac, Safari’s engine for any site",
    lede: "Read an article on its own, translate pages on your Mac instead of sending them to Google, open any site in Safari’s engine, and get a notification when a page changes.",
    summary:
      "0.1.65 brings Reader to the Mac: ⌥⌘R lays a page’s article over it with its own font, size, width and colours. On macOS 15 and later, Translate uses Apple’s Translation framework, so the page is translated on your Mac and not sent to Google. Any site can open in Safari’s engine from its Site Control Center or the command bar, and Max ▸ Notify Me watches a page for you and sends a notification when what you asked for happens. Folders and groups take one of eight colours or one of your own, a call left in a background tab gets Arc’s call card in the sidebar, and Unload Tab, suggestions under the toolbar’s address and a four-pane grid for Split View join the settings. Thank you, Robert Jandow, Toni Biočić, daniel-inderos and 0xJeu, for the pull requests; and Judah, Chandraprakash Darji, Ragul Sundaram, Birol Sevim, kcussiefil, Abhishek Kanani, manonstreet, martinandrewjames, 98719pear, Abrar Zha, VnctMgnr, Gulshan Kumar, Sayor Debbarma, Brady Sewall, zombopanda, RayTMM, Bing Wen, Roman Borodavkin, bowhead, NandiyaLive and nvestor for the reports and ideas.",
    sponsors: [
      { login: "gc4rzfwvw5-bot", name: "Themistoklis G" },
      { login: "Assurance-Contractors", name: "Assurance Contractors" },
    ],
    highlights: [
      {
        title: "Reader on the Mac",
        body: "View ▸ Show Reader (⌥⌘R), the command bar or the Reader button in the toolbar lays a page’s article over the page, without its ads and menus. The Aa menu picks the font, text size, column width and light, sepia or dark. Escape goes back to the page, which stays loaded underneath (#1202).",
        media: {
          src: "/releases/0.1.65/reader.mp4",
          poster: "/releases/0.1.65/reader.jpg",
          alt: "Cra’s blog post “Arc Browser vs Chrome: Which Should You Use Now?” is open, with the site’s menu bar and a large illustration. The pointer goes to the Reader button in the toolbar and the article opens over the page on its own, in a serif column. A click on Aa opens the Reader menu with Font, Text Size, Width and Page; a click on Sepia turns the page a warm beige",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Translate on your Mac",
        body: "On macOS 15 and later, Translate uses Apple’s Translation framework: the page is translated on your Mac, not sent to Google, from Arc’s translate button and from the page menu’s Translate to English. Use Original puts the page’s own words back without a reload. On macOS 14, or for a pair of languages Apple can’t translate, Chromium translates as before (#1201).",
        // no clip: on-device Translate in the clip copy (renamed, ad-hoc signed) stopped after “on the Mac” for fr→en and es→en with no download prompt and no translation, so there was nothing to film
      },
      {
        title: "Safari’s engine for any site",
        body: "Every page’s Site Control Center has the Safari’s Engine switch, and the command bar offers Open in Safari’s Engine, and Open in Chromium on the way back. Settings ▸ Advanced ▸ Sites with their own engine lists the sites you moved, and removing one gives it back the engine Cra picks (#1203).",
        media: {
          src: "/releases/0.1.65/site-engine.mp4",
          poster: "/releases/0.1.65/site-engine.jpg",
          alt: "Cra’s home page on crabrowser.app is open in the Studio space. The pointer goes to the sliders button in the sidebar’s address field and Site Control Center opens, listing Developer Mode, Ad Blocking, Automatic Picture-in-Picture and Safari’s Engine, Off. Safari’s Engine is switched on, the popover closes and the page loads again, now in Safari’s engine",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Notify Me",
        body: "Max ▸ Notify Me watches a page for you: right-click a tab, pick Notify Me When This Page Changes…, say what to look for (“the price drops below 80”, “tickets go on sale”) and how often. Cra checks in the background and sends a notification when it happens. Prices are compared in code, only a changed page goes to Apple Intelligence on your Mac, and nothing leaves the Mac. Off by default (PR #1225, Robert Jandow).",
        media: {
          src: "/releases/0.1.65/notify-me.mp4",
          poster: "/releases/0.1.65/notify-me.jpg",
          alt: "Cra’s home page is open in the Studio space. A right-click on the pinned Hacker News tab opens its menu, and Notify Me When This Page Changes… is picked. Hacker News opens with the Notify Me popover beside its address: “a post about Cra” is typed into What should Cra look for?, with Check Every Day under it, and a note that notifications for this copy of Cra are off. A click on Notify Me closes it and a toast says “Cra will check this page every day”",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Folder and group colours",
        items: [
          "On Open folders on cards, a folder’s or group’s menu has eight colours and a ring after them picks one of your own, with your last three kept (PRs #1216 #1235, Toni Biočić; discussion #915, bowhead).",
          "A drag opens a gap where the tab will land, in place of Arc’s line, and the floating row takes the width of the level it lands at (PR #1240, Toni Biočić).",
          "A folder inside another starts its card a level in (PR #1195, Toni Biočić).",
          "Settings ▸ General ▸ Show loaded tabs in closed folders keeps a closed folder’s loaded tabs in sight. Off by default (PR #1208, Toni Biočić; discussion #1031).",
        ],
        media: {
          src: "/releases/0.1.65/folder-colors.mp4",
          poster: "/releases/0.1.65/folder-colors.jpg",
          alt: "Right-clicking the Launch folder opens its menu with colour swatches; picking green tints the folder's card green, then a second pick turns it pink",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Calls in the sidebar",
        body: "A Google Meet, or any call, left in a background tab gets Arc’s call card in the sidebar player: the tab’s icon, a microphone that mutes the call and a camera that turns it off, following Meet’s own buttons. The Island player shows them too (#1054, Chandraprakash Darji).",
        media: {
          src: "/releases/0.1.65/call-card.mp4",
          poster: "/releases/0.1.65/call-card.jpg",
          alt: "A test call left in a background tab shows its card in the sidebar player; clicking the card's microphone mutes the call and the camera button turns its camera off, both icons crossing out",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Unload Tab and more for tabs",
        items: [
          "Unload Tab, in a tab’s right-click menu and the command bar, closes its page now and keeps the tab where it was, with its back and forward list.",
          "Settings ▸ General ▸ Show suggestions under the toolbar’s address, and Reset pinned tabs when Cra opens, which puts every pinned tab and Favorite back on its pinned page at launch.",
          "Settings ▸ General ▸ Fade Today tabs that aren’t loaded, beside the switch for pinned tabs. All four are off Arc’s path, so the switches are off by default (NandiyaLive).",
        ],
        media: {
          src: "/releases/0.1.65/unload-tab.mp4",
          poster: "/releases/0.1.65/unload-tab.jpg",
          alt: "Right-clicking the macOS tab in Today and choosing Unload Tab frees its page, and the row fades like the other unloaded Today tabs below it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Four panes as a grid",
        body: "Settings ▸ Links ▸ Show four panes as a grid shows a split of four panes two by two, and more in rows of three. Both dividers drag, and Flip Split View Orientation fills the columns first. Off by default, as Arc’s splits are one row (discussion #1050, RayTMM).",
        media: {
          src: "/releases/0.1.65/split-grid.mp4",
          poster: "/releases/0.1.65/split-grid.jpg",
          alt: "Four panes, Cra, Hacker News, Wikipedia and MDN, sit two by two; dragging the divider between the columns narrows the left pair, then widens it, and both rows follow",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "More",
        items: [
          "Settings ▸ Advanced ▸ Export Data saves every space and its tabs as one Markdown file, as Arc writes it (#1200).",
          "Settings ▸ Agents ▸ Profiles agents can access: a local agent sees only the profiles you check (discussion #1183, Bing Wen).",
          "Settings ▸ Advanced ▸ Power saving mode is Off, On battery or Always; On battery keeps the window’s shadow while plugged in (#1068, zombopanda).",
          "Screen sharing goes through macOS’s own picker on macOS 15 and later, as in Chrome, and no longer asks for Screen Recording (#1194, Ragul Sundaram).",
          "⇧⌘T and ⌘Z bring back a group closed with its ✕, a deleted folder (folder first, then a tab a press, as Arc 1.176 does) and a ⌘-click group that went with its tab; a ⌘-click group’s header has Tidy’s ✕ (PRs #1207 #1224, Toni Biočić; discussion #1104, Roman Borodavkin).",
          "⌘1…⌘9 and Next and Previous Tab skip tabs hidden in a closed folder or a collapsed Pinned section, as in Arc (PR #1209, daniel-inderos).",
          "On Open folders on cards, a link from a tab in a group opens at the group’s end or top, where new tabs go, and a switch makes ⌥⇧-click open it there behind the page (PR #1223, Toni Biočić).",
          "⌘T from a video in full screen leaves full screen and opens the new page with the sidebar, as in Arc (PR #1222, Toni Biočić).",
          "A click on the page that closes the command bar leaves the Library open (PR #1239, Toni Biočić).",
          "The Settings member card tilts toward the pointer with a soft light, as Arc’s does, and lies still with Reduce Motion (PRs #1206 #1234, Toni Biočić).",
          "A typed host and port, such as example.com:8443, opens over HTTPS, and only localhost itself opens over plain http (#1191 #1248, PRs #1193 #1198 #1249, 0xJeu).",
          "Help ▸ Join the Cra Discord… and Help ▸ Star Cra on GitHub.",
        ],
        // no clip: settings and keys with nothing new to look at beyond the clips above
      },
      {
        title: "Fixes",
        items: [
          "The open tab’s row casts Arc’s soft shadow below it, also in the slid-out sidebar and after ⇧⌘T (#831, Judah and Toni Biočić), and so does the open Favorite (#1237, Judah).",
          "↓ in the ⌘T list moves a whole row at once past the fifth, as Arc’s does, not in a slide (#1236, Judah).",
          "Out of full screen with the sidebar hidden, the window’s buttons stay hidden on macOS 27 (#1177, kcussiefil), and a window closed in full screen there takes its Space with it (#1238, Sayor Debbarma).",
          "The floating sidebar’s buttons stay in its row once it has been out over a full-screen window (#1205, Abhishek Kanani), and in Dark it has Arc’s outline, round its right corners too (#1219, 98719pear and Abrar Zha).",
          "Sync merges a sidebar another Mac wrote from an older copy, instead of replacing this Mac’s whole sidebar with it (#1199, nvestor on Discord).",
          "Google Sheets’ ⌥⌘V pastes the format only, as the page asks, not the cell (#1217, martinandrewjames).",
          "A new tab whose first page an extension or site sends to an app closes once the app opens, as in Chrome (#1221, VnctMgnr).",
          "Esc or a click on another pane closes Add Split View’s empty pane with the command bar (#1226), and Apple Music’s Open in Music asks to open Music (#1228), Gulshan Kumar.",
          "The theme editor’s pad keeps the knob under the pointer through the middle (#1196, Birol Sevim), its slider and dial are off with no colour picked (#1214, manonstreet), and the pointer on a colour dot grows them all, as in Arc (#1220).",
          "Site Control Center’s circles and pinned badge take the space’s colour on a light popover, and its buttons have Arc’s outline (#1215, manonstreet).",
          "A call’s Picture in Picture window opens once a video coming home from Picture in Picture has closed its own, and Cra’s log says where the call’s window went (#1044, Brady Sewall).",
          "1Password’s popup shows when it opens after you unlock it, not only within 3 seconds.",
          "Three crashes: an extension popup that asks with alert(), a tooltip macOS refused, and the floating sidebar’s window buttons after their window had gone.",
        ],
      },
    ],
    changes: {
      added: [
        "Reader on the Mac (#1202), Safari’s engine for any site (#1203), Max ▸ Notify Me (PR #1225), Export Data (#1200)",
        "Folder colours and drag gap (PRs #1216 #1235 #1240), call card (#1054), Unload Tab, four-pane grid (discussion #1050)",
        "Profiles agents can access (discussion #1183), Show loaded tabs in closed folders (PR #1208), Power saving On battery (#1068)",
      ],
      changed: [
        "Translate on the Mac with Apple’s Translation framework (#1201), macOS’s screen sharing picker (#1194)",
        "⇧⌘T for groups and folders (PRs #1207 #1224), keys skip hidden tabs (PR #1209), typed host:port over HTTPS (#1191 #1248)",
      ],
      fixed: [
        "Row and Favorite shadows (#831 #1237), ⌘T list (#1236), full screen on macOS 27 (#1177 #1238), floating sidebar (#1205 #1219)",
        "Sync merge (#1199), Sheets ⌥⌘V (#1217), app-link tab (#1221), Split View Esc (#1226), Apple Music (#1228), theme editor (#1196 #1214 #1220)",
        "Site Control Center (#1215), Meet PiP (#1044), 1Password popup, three crashes",
      ],
    },
  },
  {
    version: "0.1.64",
    date: "2026-12-04",
    title: "Websites as apps, agents in the sidebar",
    lede: "Install any website as an app with its own window and Dock icon, see agents at work in the sidebar, follow downloads on Arc’s blue ring, and pick any SF Symbol for a space.",
    summary:
      "0.1.64 installs a website as an app: File ▸ Install Page as App… gives it its own window, Dock icon and ⌘-Tab entry, and Settings ▸ Links ▸ Apps… lists the apps you installed. Settings ▸ Agents can show an agent’s pill only on the pages it works in, a card for each agent in the sidebar and a mark on its space. The Library button shows Arc’s blue ring while a download runs, a space’s Icon tab searches every SF Symbol, and an Easel capture goes live with ▶. Pinned tabs that aren’t loaded can fade, ⌘-click link groups are named after their site, the Little Window gets Arc’s extensions menu, and pages keep taking keys and clicks after an event they can’t read. Thank you, Toni Biočić, Robert Jandow, Dom Bavetta and gwsbhqt, for the pull requests; and Birol Sevim, manonstreet, Kunaal, grimenny, neolytic, atoll-quest, takboo, cysazi, Tarık Kavaz, Rafael Polanco, Chandra, Ugur Demirci and big_lofi007 for the reports.",
    sponsors: [{ login: "gtrufitt", name: "Gareth Trufitt" }],
    highlights: [
      {
        title: "Websites as apps",
        items: [
          "File ▸ Install Page as App…, or “install app” in the command bar, installs the page’s website as an app. It opens in its own window, with its own Dock icon and ⌘-Tab entry, and its launcher goes in Applications ▸ Cra Apps.",
          "Settings ▸ Links ▸ Apps… lists the websites you installed, with Open and Remove. A link to another site opens in Cra, through Air Traffic Control, or stays in the app if you pick that.",
        ],
        media: {
          src: "/releases/0.1.64/web-apps.mp4",
          poster: "/releases/0.1.64/web-apps.jpg",
          alt: "Tide, a tide-table website, is open in Cra. The command bar opens, “install app” is typed and Install Page as App… is picked. A sheet shows Tide’s wave icon and its name; a click on Install, Cra says “Installed Tide”, and Tide opens in a window of its own, with its own title bar, over Cra’s window",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Agents in the sidebar",
        items: [
          "Settings ▸ Agents ▸ Show the pill only on pages the agent works in: each page an agent works in gets its own pill, and other pages show none.",
          "Agent card in the sidebar: a card above your tabs for each agent at work, with its face and what it’s doing.",
          "Mark in the sidebar: a ring, a tint or the agent’s face on the space it works in. All three are off by default (discussion #1123, Toni Biočić).",
          "With two agents at work, the pill is the one whose tab is in front, and its words no longer jump when the agent moves between its tabs (PRs #1161 #1176, Toni Biočić).",
        ],
        media: {
          src: "/releases/0.1.64/agents-sidebar.mp4",
          poster: "/releases/0.1.64/agents-sidebar.jpg",
          alt: "Cra’s home page is open in the Studio space. An agent, Claude Code, starts working in the pinned Hacker News tab: a card at the bottom of the sidebar says “Claude Code is opening a page”, then “clicking on” and “typing on news.ycombinator.com”, and Hacker News’s row gets a ring round its icon and the agent’s face. A click on the row opens Hacker News, the card goes, and the agent’s pill shows over the page with Take Over",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s download ring",
        body: "While a download runs, the Library button shows Arc’s blue ring in place of the file, and a click opens Library ▸ Downloads, never Finder. A running download’s row in the Library shows the same ring (#1172, Birol Sevim).",
        media: {
          src: "/releases/0.1.64/download-ring.mp4",
          poster: "/releases/0.1.64/download-ring.jpg",
          alt: "On a Fernway Studio brand kit page, a click on Download sends the file to the bottom of the sidebar, where the Library button shows a pale disc with a blue ring and arrow that fills as the download runs. Pointing at it shows the download; a click opens Library ▸ Downloads, where fernway-brand-kit.zip has the same blue ring and counts up its megabytes",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Every SF Symbol for a space",
        body: "A space’s Icon tab searches every SF Symbol your Mac can draw, by name or keyword, and its menu browses them by category. Return picks the first match (PR #1185, Robert Jandow).",
        media: {
          src: "/releases/0.1.64/space-symbols.mp4",
          poster: "/releases/0.1.64/space-symbols.jpg",
          alt: "Library ▸ Spaces shows the Studio, Personal, Weekend and Reading cards. A click on Personal’s seedling icon opens its icon picker on Emoji; a click on Icon shows a grid of symbols, and typing “leaf” in the search field narrows it to five leaf symbols. A click on the filled leaf closes the picker, and Personal’s card has the leaf as its icon",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Easel captures go live",
        body: "A capture on an Easel has Arc’s ▶ beside its ↗: it shows the live website in the card, and ⏸ goes back to the screenshot (#1168).",
        media: {
          src: "/releases/0.1.64/easel-live.mp4",
          poster: "/releases/0.1.64/easel-live.jpg",
          alt: "An Easel holds a capture of Tide, a tide-table page, frozen at “+0.23 m falling”. The pointer goes to the capture’s bar and clicks ▶; Cra asks “Replace this screenshot with the live website?” and Show Live Website is clicked. The card turns live: the tide’s height and its wave move. A click on ⏸ puts the screenshot back",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Sidebar and Library",
        items: [
          "Settings ▸ General ▸ Fade pinned tabs that aren’t loaded draws a pinned tab with no live page faded. Off by default (Chandra).",
          "A ⌘-click link group is named after the site its links came from, such as “YouTube”, and Max ▸ Tidy Group Names names it from its tabs with Apple Intelligence (#999).",
          "A ⌘-click or middle click that Air Traffic Control sends to another space says “New Tab Created in <space>”, also with the sidebar out, as in Arc (#1184, cysazi).",
          "With Settings ▸ Tabs ▸ Translucent sidebar, the space’s Light or Dark picks the glass and its text, and the theme editor’s sun and moon change it, docked or out over the page (#1144, Birol Sevim).",
          "Settings ▸ Tabs: Tab height goes up to 44 pt and Text size to 16 pt; Arc’s 40 and 14 stay the defaults (#1152, atoll-quest).",
          "One click on a space’s name renames it when nothing is pinned, and one click on a Library ▸ Spaces card’s name renames it in place, as in Arc (PR #1166, Toni Biočić).",
          "On Open folders on cards, a closed folder or group is one row, and its preview ends in a + row for a new tab (PR #1164, Toni Biočić).",
          "↓ Clear above Today shows while the pointer is anywhere over the sidebar, and on each Library ▸ Spaces card (PR #1165, Toni Biočić).",
          "Settings ▸ Tabs ▸ Click beside the Library closes it, off by default (PR #1136, Toni Biočić).",
        ],
        media: {
          src: "/releases/0.1.64/faded-pinned.mp4",
          poster: "/releases/0.1.64/faded-pinned.jpg",
          alt: "In the Studio space, the pinned tabs that aren’t loaded (VictorKildahl/cra, SwiftUI, Roadmap, Hacker News, Are.na) are drawn faded, while the open Cra tab is whole. A click on Hacker News, then Are.na, then VictorKildahl/cra opens each one, and each row turns whole as its page loads",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Little Window",
        items: [
          "The puzzle piece opens Arc’s extensions menu, and shows only when the page’s profile has an extension. The profile sits at the address’s left (#1157, manonstreet).",
          "Its strip takes the browser’s appearance, View ▸ Appearance included, never the page’s colour, as Little Arc does (#1178, manonstreet).",
        ],
        // no clip: the extensions menu needs an installed extension in the demo profile; the strip is a colour change
      },
      {
        title: "For agents",
        items: [
          "page_screenshot takes the full page, an element by ref or selector, and PNG (PR #1158, gwsbhqt), works in WebKit tabs again, and leaves the page at its size when a capture times out (#1180, takboo).",
          "page_console shows object previews and looks up an entry’s details by id (PR #1162, gwsbhqt).",
        ],
        // no clip: tools for agents, nothing to see in the window
      },
      {
        title: "Fixes",
        items: [
          "A page keeps taking keys, clicks and scrolling after an input event it can’t read, such as coming back to Cra with ⌘-Tab (#1173).",
          "The loading bar clears when the main document finishes, also while a late frame still loads, as in Arc (#1155, PR #1156, Dom Bavetta).",
          "Exposé and Mission Control outline only Cra’s windows; Chrome’s find bar no longer leaves a 1×1 window in a corner (#1108, Rafael Polanco).",
          "Cyrillic and other international domain names read as people write them, not as Punycode (#1148, grimenny).",
          "⌘-click on ↻ duplicates the tab, as in Arc, and ⌘⇧-click brings the copy to the front (#1149, neolytic).",
          "⌘S over a full-screen video slides the sidebar out over it, and back (#1171, Kunaal).",
          "The green button leaves full screen after the hidden sidebar has slid out, and the traffic lights stay hidden on the way out (#1175, Birol Sevim).",
          "Pause on the sidebar player pauses Spotify and other pages that play outside the page (#1188, Ugur Demirci).",
          "A developer-mode tab’s address line shows only while it fits inside the ring (#1174, Tarık Kavaz).",
          "With iCloud Drive off, Settings ▸ Sync asks you to turn it on, not only to sign in (#1167, big_lofi007).",
          "A toast wider than its window is cut to fit and ends in “…” (PR #1160, Toni Biočić), and VoiceOver opens and closes a Tidy Tabs group’s header on cards (PR #1163, Toni Biočić).",
        ],
      },
    ],
    changes: {
      added: [
        "Install websites as apps, Settings ▸ Links ▸ Apps… (discussion #470)",
        "Agent pill per page, agent card and mark in the sidebar (discussion #1123), every SF Symbol for a space (PR #1185)",
        "Easel capture ▶ live (#1168), fade unloaded pinned tabs, Tidy Group Names, ⌘-click ↻ duplicates (#1149)",
      ],
      changed: [
        "Arc’s download ring opens Downloads (#1172), link groups named by site (#999), ATC toast (#1184)",
        "Translucent sidebar Light/Dark (#1144), Tab height 44 pt (#1152), Little Window menu and strip (#1157 #1178)",
        "One-click space rename (PR #1166), closed groups as rows (PR #1164), ↓ Clear on hover (PR #1165)",
      ],
      fixed: [
        "Input after an unreadable event (#1173), loading bar (#1155), Exposé outline (#1108), Punycode (#1148)",
        "⌘S over full-screen video (#1171), leaving full screen (#1175), Pause on Spotify (#1188), Sync wording (#1167)",
        "MCP page_screenshot size (#1180) and WebKit tabs, developer-mode ring (#1174), toasts in narrow windows (PR #1160)",
      ],
    },
  },
  {
    version: "0.1.63",
    date: "2026-12-03",
    title: "Email links in Gmail, Split View as in Arc",
    lede: "Let Gmail open your email links, split tabs as quickly as Arc does, see which page an agent is working on, and put Tidy Tabs groups on cards.",
    summary:
      "0.1.63 lets a website you allow, such as Gmail, open email and other links, and Settings ▸ Links lists those websites. Split View works the way Arc does: a dragged tab offers the split after 0.2 s, new panes go at the end, and a page that goes full screen shows on its own. Agents are easier to see: the page an agent controls can glow at its edges, a favorite shows the agent’s face, and Settings ▸ Agents shows each agent’s launcher. With Open folders on cards, Tidy Tabs groups sit on cards. Restore in the Library keeps it open, ⌃Space toggles the sidebar, and Picture in Picture no longer starts on ⌘H or ⌘F. Thank you, Toni Biočić, Roman Borodavkin, Nicky Molina, gwsbhqt, Hritish Mahajan and jake, for the pull requests; and Anaro, Birol Sevim, Abhishek Kanani, Akihiro MATSUSHiMA, Yegor689, Bo-Han Lai, sherpascott, manonstreet, barish, 0xJeu, zhengziyi0117, ItsGreenFire, AetherGravity, Tarık Kavaz, MotasR, Ethan Doh, Davide Conte, Ady and nvestor for the reports.",
    sponsors: [
      { login: "lucasrcosta", name: "Lucas Costa" },
      { login: "jonphipps", name: "Jon Phipps" },
    ],
    highlights: [
      {
        title: "Email links open in Gmail",
        body: "When Gmail, or any other website, asks to open email links, Cra asks you on its own card. If you allow it, a mailto: link on a page, in a new tab or from another app opens in that website. Settings ▸ Links ▸ Websites… lists the websites you allowed or turned down in every profile, and you can remove any of them (#1103, Anaro).",
        media: {
          src: "/releases/0.1.63/email-links.mp4",
          poster: "/releases/0.1.63/email-links.jpg",
          alt: "A Fernway Studio contact page is open in Cra. A new tab opens Postbox, a webmail page, and Cra’s card hangs from the sidebar’s address field: “Allow 127.0.0.1:47163 to open a kind of link, like email or calendar links?” with Not Now and Allow. A click on Allow, then back on Fernway’s tab a click on its hello@fernway.studio button opens Postbox’s New message, addressed to hello@fernway.studio, in that tab",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Split View as in Arc",
        items: [
          "Drag a tab onto another tab and the split shows after 0.2 s, as in Arc, not after a full second (#1125, PR #1137, Yegor689 and Nicky Molina).",
          "Add Split View, ⌥-click and Open Link in Split View put the new pane at the end of the split (#1112, Ethan Doh).",
          "When a page in a split goes full screen, such as a video, it shows on its own, and the split comes back when you leave full screen (#1111).",
          "A split started from a pinned tab keeps that tab’s page, history and sign-in, as in Arc (#1113, nvestor).",
        ],
        media: {
          src: "/releases/0.1.63/split-view.mp4",
          poster: "/releases/0.1.63/split-view.jpg",
          alt: "In the Studio space, the pinned Are.na tab is dragged up onto Hacker News’s row. It rests there a moment, the row turns into a split preview, and on release Hacker News and Are.na open side by side as one split",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "See where an agent works",
        items: [
          "Settings ▸ Agents ▸ Glow on the page an agent controls: a soft, colourful edge while an agent works on the page. Off by default (PRs #1130 #1154, Toni Biočić).",
          "A favorite’s tile shows the agent’s face while an agent works in its tab, as a tab’s row already did (PR #1128, Toni Biočić).",
          "The agent’s pill shrinks to its face as soon as you switch to another tab (discussion #579, Davide Conte; PR #1127, Toni Biočić).",
          "Settings ▸ Agents can approve local agents without asking, off by default, and shows each agent’s launcher path and signature (PRs #1142 #1151, gwsbhqt).",
        ],
        media: {
          src: "/releases/0.1.63/agents.mp4",
          poster: "/releases/0.1.63/agents.jpg",
          alt: "Cra’s home page open in the Studio space. A test agent starts working on it: the pill at the bottom says “Test agent is clicking on crabrowser.app” with Take Over, the agent’s face appears on the tab’s row, and the page takes a soft, colourful glow at its edges while it scrolls down. Then the agent works in Linear too, and the Linear favorite’s tile wears the agent’s small face in its bottom right corner",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Tidy Tabs groups on cards",
        body: "With Settings ▸ Tabs ▸ Open folders on cards on, a Tidy Tabs group sits on a card with its tabs one level in, and its header opens and closes it as a folder’s does (#1093, Abhishek Kanani; PR #1132, Toni Biočić).",
        media: {
          src: "/releases/0.1.63/tidy-cards.mp4",
          poster: "/releases/0.1.63/tidy-cards.jpg",
          alt: "With Open folders on cards on, a Tidy Tabs group named “Type & colour” sits on a card under New Tab, with Instrument Serif and OKLCH one level in and the folder glyph before its name. A click on its header closes it around the open Instrument Serif tab, which stays in sight, and a second click opens the card again",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Library and sidebar",
        items: [
          "Restore in Library ▸ Archived Tabs keeps the Library open and says “Tab restored to <space>. Click to view.”, as in Arc, and the restored tab stays past the next auto-archive (PR #1129, Toni Biočić).",
          "Esc closes the Library from Spaces and every page after it, and a second click on a Spaces card’s brush closes the theme editor, as in Arc (PRs #1116 #1117, Toni Biočić).",
          "⌃Space toggles the sidebar it slid out. Esc, a click outside it, or 3 s with the pointer elsewhere send it back, as in Arc (#1094, Birol Sevim).",
          "With a Peek open, one click on a tab, folder or favorite opens it (#1124, PR #1141, Akihiro MATSUSHiMA and Nicky Molina).",
          "A folder’s hover preview closes when the folder opens, and it is light in a light appearance (#1080, sherpascott; PRs #1118 #1145, Roman Borodavkin).",
          "Hover tips are light in a light appearance (#1100, manonstreet), and a long tab title shows whole in its tip (#1119, PR #1120, Hritish Mahajan).",
          "Esc closes every icon picker, as in Arc (PR #1135, Toni Biočić), and a Favorites card under a dragged tab hides its × and turns the tab into a tile (PR #1109, Toni Biočić).",
          "The window’s traffic lights stay in colour while Cra is in the background, on macOS 26’s glass buttons too, and the floating sidebar’s buttons hover as one group (#1107, Birol Sevim; PRs #1121 #1139, Roman Borodavkin and Nicky Molina).",
        ],
        media: {
          src: "/releases/0.1.63/library-restore.mp4",
          poster: "/releases/0.1.63/library-restore.jpg",
          alt: "Library ▸ Archived Tabs open beside Are.na in the Studio space, listing Copenhagen and Faroe Islands under Today. The pointer goes to Copenhagen’s row and clicks its restore arrow: the row goes, the Library stays open, and a toast at the top right says “Tab restored to Personal. Click to view.”",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Settings ▸ General ▸ Reopen tabs without switching to them: a tab closed from its row comes back without taking the open tab’s place. Off by default (PR #1133, Toni Biočić).",
          "Settings ▸ Extensions ▸ Side panels ▸ Show the side panel’s name above its page. Off by default (PR #1134, Toni Biočić).",
        ],
        // no clip: two settings that are off by default; the pictures in Settings show them
      },
      {
        title: "Fixes",
        items: [
          "⌘H no longer sends a playing video to Picture in Picture (#1126, PR #1140, Bo-Han Lai and Nicky Molina), and neither does ⌘F or a small window over Cra (#1122, ItsGreenFire).",
          "YouTube no longer stays stuck on “Playing in picture-in-picture” after a tab switch (#1061, Tarık Kavaz).",
          "A tab a page opens in front of it goes below the tab it came from, after the ones that page opened before, as in Arc (#1106, barish and 0xJeu).",
          "After a page’s “Leave site?” stops a quit, Cra works as before (#1090, zhengziyi0117).",
          "File ▸ Save Page As ▸ Web Page, HTML Only saves the page again (#1060, PR #1115, jake).",
          "A Wacom pen’s Pan/Scroll drag switches spaces again (#1083, AetherGravity).",
          "With Swipe between spaces off, a mouse’s sideways wheel over the sidebar no longer switches spaces either (#1003, Tarık Kavaz and MotasR).",
          "The glass player in the auto-hiding sidebar matches the panel around it (#1114, Ady).",
          "A double-click on the strip above the page zooms the window, and it stays zoomed.",
          "The theme editor reads clicks on the main thread (PR #1110, Roman Borodavkin), and the test tools got sturdier (PRs #1131 #1147 #1150, Toni Biočić and Roman Borodavkin).",
        ],
      },
    ],
    changes: {
      added: [
        "Websites open email links, Settings ▸ Links ▸ Websites… (#1103, Anaro)",
        "Agent page glow (PRs #1130 #1154), agent face on favorites (PR #1128), auto-approve and launcher path (PRs #1142 #1151)",
        "Tidy Tabs groups on cards (#1093, PR #1132), Reopen tabs without switching (PR #1133), side panel name (PR #1134)",
      ],
      changed: [
        "Split hold 0.2 s (#1125, PR #1137), new panes at the end (#1112), full screen alone (#1111), pinned split (#1113)",
        "Library Restore stays open (PR #1129), Esc (PRs #1116 #1135), ⌃Space toggles (#1094), Peek click (#1124, PR #1141)",
        "Light folder previews and tips (#1080 #1100, PR #1145), long tips (#1119), traffic lights in colour (#1107)",
      ],
      fixed: [
        "Picture in Picture on ⌘H (#1126), ⌘F (#1122) and YouTube (#1061), tabs a page opens (#1106), cancelled quit (#1090)",
        "Save Page As HTML Only (#1060), Wacom pen (#1083), sideways wheel (#1003), glass player (#1114), strip zoom",
      ],
    },
  },
  {
    version: "0.1.62",
    date: "2026-12-02",
    title: "Settings search, Arc’s install sheet",
    lede: "Search every setting with ⌘F, add extensions through Arc’s install sheet or a signed .crx, ⌥-drag a tab to copy it, and get Chrome stable’s latest security fixes.",
    summary:
      "0.1.62 runs on Chromium 159.0.8154.74 with Chrome stable’s latest security fixes, and userscript managers such as Tampermonkey work again. Settings has a search field (⌘F), extensions install through Arc’s sheet with an “It can:” box or from a signed .crx file, and Agents has a tab of its own. A tab ⌥-dragged in the sidebar is copied, ⌃Space slides a hidden sidebar out over the page, a tab dragged over a space’s name brings back its closed Favorites card, and Easels get Arc’s space handle. Ask on Page works in a Peek, Startpage is a search engine choice, and Power saving mode keeps an idle see-through window from drawing its shadow on every frame. Thank you, Toni Biočić, 0xJeu, Roman Borodavkin and Farmer Paul, for the pull requests; and Abhishek Kanani, Tarık Kavaz, sashkohristov, Satoshi Morita, Kunaal, Andreas Schäfer, zombopanda, Brandon Williams, manonstreet, Hritish Mahajan, Jared, EzraNz, MotasR, hnaandrianaivo-lab, quape, Birol Sevim, adhiboud, Brady Sewall, xtrats, Elia Orsini and dkapo88 for the reports.",
    highlights: [
      {
        title: "Chrome’s security fixes, and userscripts run again",
        media: {
          src: "/releases/0.1.62/engine.mp4",
          poster: "/releases/0.1.62/engine.jpg",
          alt: "Cra’s About window over crabrowser.app in the Studio space, reading Version 0.1.62 and Chromium 159.0.8154.74",
          width: 1520,
          height: 968,
        },
        items: [
          "Cra’s engine moves to Chromium 159.0.8154.74, with every security fix Chrome stable has shipped (#1086).",
          "Tampermonkey, Violentmonkey and their scripts run again, with Chromium’s fix for events from a removed frame (#908, xtrats and Elia Orsini).",
          "Calls from GoHighLevel and other Twilio phones connect: Cra handles WebRTC as Chrome and Arc do, so macOS may ask once whether Cra may find devices on your local network. Allow it for calls in the browser (#1046, hnaandrianaivo-lab).",
          "An extension allowed in incognito opens its tabs from an incognito page in that incognito window (#1066, MotasR).",
        ],
      },
      {
        title: "Search Settings",
        body: "A magnifier at the right end of Settings’ title bar, or ⌘F, searches every setting by name and description, and a pick scrolls to its row and lights it (discussion #1089, dkapo88). Connecting Claude, Codex or Cursor has a tab of its own, Agents, beside Max, and Cra ▸ Connect an Agent… opens it.",
        media: {
          src: "/releases/0.1.62/settings-search.mp4",
          poster: "/releases/0.1.62/settings-search.jpg",
          alt: "Settings open on General over a Cra window. A click on the magnifier at the title bar’s right end turns the window into Search Settings, and typing “side” lists Sidebar, Sidebar on the right, Fit more in a narrow sidebar, Translucent sidebar and more, each with its tab. A click on Translucent sidebar goes back to General, scrolled to that row, which is lit",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s install sheet for extensions",
        body: "Adding an extension asks in Arc’s sheet with an “It can:” box in place of Chromium’s dialog (#998, PR #1101, Toni Biočić). Settings ▸ Extensions ▸ Install from .crx File… installs a signed package such as uBlock Origin’s, checked by Chrome and kept up to date from its own address (#1065, Andreas Schäfer).",
        media: {
          src: "/releases/0.1.62/install-sheet.mp4",
          poster: "/releases/0.1.62/install-sheet.jpg",
          alt: "Dark Reader’s page in the Chrome Web Store. A click on Add to Cra dims the page under Arc’s sheet: Cra’s icon and Dark Reader’s, “Add the ‘Dark Reader’ extension to Cra?”, an “It can:” box reading “Read and change all your data on all websites”, and Cancel and Add Extension. Cancel closes it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Drag, copy and reveal in the sidebar",
        items: [
          "A tab dragged with ⌥ held is copied where you let go, and the copy opens, as in Arc (#1067, sashkohristov).",
          "A tab dragged over a space’s name brings back the Favorites card its × closed, and a space with no favorites takes its first one by drag again (#1095, quape; PR #1096, Toni Biočić).",
          "Reveal Current Tab (⌃Space) with the sidebar hidden slides it out over the page, as in Arc (#1094, Birol Sevim).",
          "A folder’s name renames only on a quick double-click, so two slower clicks open and close it (discussion #1087, dkapo88).",
          "A quick flick between spaces keeps moving after your fingers lift (#1069, dkapo88).",
        ],
        media: {
          src: "/releases/0.1.62/sidebar-drag.mp4",
          poster: "/releases/0.1.62/sidebar-drag.jpg",
          alt: "In the Studio space, the pinned Are.na tab is dragged with ⌥ held: a green plus badge rides with it up past Launch’s tabs. Let go between the first pinned tab and the Launch folder, a copy of Are.na lands there and opens, while the original stays in its place under Hacker News",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Easels’ space handle",
        body: "With the pointer at the canvas’s left edge, Arc’s handle and line appear: drag it to move everything the line crosses and everything below it, in one undo step (#1059, manonstreet).",
        media: {
          src: "/releases/0.1.62/easel-handle.mp4",
          poster: "/releases/0.1.62/easel-handle.jpg",
          alt: "An easel with a green rectangle, a red ellipse, a blue arrow and a white stroke in a row. With the pointer at the canvas’s left edge above them, a round handle and a faint line across appear and the shapes below are outlined; dragging the handle down moves all four down together, leaving space under the title",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Ask on Page works in a Peek: with Settings ▸ Max ▸ Ask on Page on, ⌘F asks about the Peek’s page (#1097, Abhishek Kanani).",
          "Startpage is a search engine choice in Settings ▸ Profiles and a space’s Search Engine menu.",
          "Settings ▸ Advanced ▸ Power saving mode: see-through windows go without their shadow, which on some Macs kept WindowServer drawing an idle window every frame. Off by default (#1068, Andreas Schäfer and zombopanda).",
          "Settings ▸ Profiles: a profile’s search engine is that profile’s own, as in Arc (#1057, Brandon Williams).",
          "⌃J and ⌃K move through the command bar’s rows, as ⌃N and ⌃P do, as in Arc (#1102, Kunaal).",
          "A highlighted page in the command bar fills the field with https://, so it copies as a working link (#1074, Jared).",
          "The save panel opens in the folder your last download went to, as in Chrome and Arc (#1091, adhiboud).",
          "The ⌘T bar has Arc’s deep shadow, and the open favorite’s rim takes its icon’s main colour.",
          "The Library has Arc’s gift button beside its back arrow, and Share Cra with a Friend’s ticket shows the whole message and link (PRs #1098 #1099, Toni Biočić).",
          "The sidebar tells VoiceOver which tab is open and whether a folder is expanded, with Expand and Collapse (#1084 #1085, Satoshi Morita).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "A page no longer sits partly under the toolbar until Cra quits (#1037, Abhishek Kanani).",
          "Back on a video’s tab, the video comes home from Picture in Picture even when Cra never heard its window open (#1061, Tarık Kavaz).",
          "Google Meet’s automatic Picture in Picture stays up when you switch to another space (#1044, Brady Sewall).",
          "⌃Tab no longer slows down the longer Cra runs (#1077, Hritish Mahajan).",
          "A window behind another stays behind when its hidden sidebar comes out on hover (#1081, EzraNz).",
          "A click on the floating sidebar while another app is in front follows “Switch tabs from behind other apps”, as the docked one does (#1070, PR #1073, Roman Borodavkin).",
          "With Edge to edge on, a double-click on a toolbar button or the address stays with it instead of zooming the window (PR #1078, Farmer Paul).",
          "The pinned tab’s subtitle fade finishes on the main thread (PR #1075, Roman Borodavkin).",
          "Agents: page_upload fills the file chooser a button opens, and page_read reads back only what was added to a field (PRs #1058 #1063, 0xJeu).",
          "Crashes fixed: closing a tab whose page dialog was open or waiting, a DevTools session left with no page, a stalled download in the downloads tray, Settings Sync cleaning up its folder, Cra’s performance watchdog, and closing a video’s Picture in Picture in a Safari-engine tab on macOS 15.",
        ],
      },
    ],
    changes: {
      added: [
        "Settings search (discussion #1089, dkapo88), Agents tab, Install from .crx File… (#1065, Andreas Schäfer)",
        "Arc’s extension install sheet (#998, PR #1101, Toni Biočić), ⌥-drag copies a tab (#1067, sashkohristov)",
        "Easels’ space handle (#1059, manonstreet), Ask on Page in a Peek (#1097), Startpage, Power saving mode (#1068)",
      ],
      changed: [
        "Chromium 159.0.8154.74 with Chrome’s security fixes (#1086), WebRTC as in Chrome (#1046, hnaandrianaivo-lab)",
        "⌃Space slides out a hidden sidebar (#1094, Birol Sevim), Favorites card under a drag (#1095, PR #1096)",
        "⌃J/⌃K in the command bar (#1102, Kunaal), https:// (#1074, Jared), per-profile search engine (#1057)",
      ],
      fixed: [
        "Userscripts (#908, xtrats, Elia Orsini), page under the toolbar (#1037), PiP (#1061 #1044), ⌃Tab (#1077)",
        "Window behind stays behind (#1081, EzraNz), toolbar double-click (PR #1078, Farmer Paul), six crashes",
      ],
    },
  },
  {
    version: "0.1.61",
    date: "2026-12-01",
    title: "Sidebar sizes, Add to Cra",
    lede: "Choose how tall the sidebar’s tabs are and how big their text is, install from the Chrome Web Store with Add to Cra, pin a tab by dropping it on a collapsed space’s name, and keep a playing video where it is when a link opens.",
    summary:
      "0.1.61 lets you set the sidebar’s tab height and text size, hide every space’s header and fit more in a narrow sidebar. Cra comes with a Web Store Boost, so the Chrome Web Store says Add to Cra, and Claude in Chrome reaches Claude Code with nothing imported. A tab dropped on a collapsed space’s name is pinned there, tabs picked together drag together, a Little Window’s link no longer covers a video that’s playing, and the space menu, Easels, Previews and the Boost editor match Arc 1.176. Thank you, Toni Biočić, Roman Borodavkin, Lev Khoroshansky and ProTimmy, for the pull requests; and Ido S., Rafael Polanco, Ethan, Bo-Han Lai, Evert van Brussel, Tarık Kavaz, Aneesh Melkot, Jimy, Brandon Williams, John Lago, Andreas Schäfer, Thomas Lu, EzraNz, sherpascott, Barnav M., Kawaiiosaurus, tronic1983, manonstreet, Stanly, Brady Sewall, Vivek Bheda and whyady for the reports.",
    sponsors: [{ login: "heyitsbarish", name: "barish" }],
    highlights: [
      {
        title: "Tab height and text size",
        body: "Settings ▸ General ▸ Sidebar has a Tab height and a Text size slider in place of Compact tabs, and a Space header switch hides every space’s header (discussion #637). “Fit more in a narrow sidebar” puts four square favorites in a row, seven pinned extensions in one row from 165 pt and every space’s icon in the dock. Thank you, tronic1983, for discussion #988 and the patches behind it.",
        media: {
          src: "/releases/0.1.61/sidebar-sizes.mp4",
          poster: "/releases/0.1.61/sidebar-sizes.jpg",
          alt: "Settings ▸ General’s Sidebar section beside the Studio sidebar: dragging Tab height from 40 to 33 pt makes every row and favorite shorter, Text size from 14 to 11 pt makes the tab names smaller, and Fit more in a narrow sidebar switches on",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Add to Cra in the Chrome Web Store",
        body: "Cra comes with a Web Store Boost, on from the start: the install button says Add to Cra, and Google’s “Switch to Chrome” banner and popup stay away, as in Arc. Thank you, Toni Biočić, for PR #1001.",
        media: {
          src: "/releases/0.1.61/web-store.mp4",
          poster: "/releases/0.1.61/web-store.jpg",
          alt: "uBlock Origin Lite’s page in the Chrome Web Store, with no “Switch to Chrome” banner: the install button reads Add to Cra, and a click on it brings up “Add ‘uBlock Origin Lite’?” with Cancel and Add extension",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Pin a tab on a space’s name",
        body: "Drop a Today tab on a collapsed space’s name and it joins that space’s pinned tabs, as in Arc (#1014, John Lago). Tabs picked with ⌘ or ⇧ drag together again (PR #946, ProTimmy), ⌘D pins or unpins every pick (#1018, Thomas Lu), and Move to Folder ▸ and ⌘T’s Pin to offer every folder, nested ones and other spaces’ too (#1040, discussion #987, tronic1983).",
        media: {
          src: "/releases/0.1.61/collapsed-drop.mp4",
          poster: "/releases/0.1.61/collapsed-drop.jpg",
          alt: "Studio’s pinned tabs are folded under its name. The OKLCH Color Picker tab is dragged up from Today onto the Studio name, which lights up as a band across the sidebar; dropped there, it leaves Today, and a click on Studio unfolds the pinned tabs with OKLCH Color Picker last",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A playing video stays on screen",
        // no clip: needs a video playing in one window while another app sends a link to a Little Window
        lead: true,
        body: "When a link from another app opens in a Little Window and the window it would go to is playing a video, ⌘O and the button send it to another window on the same profile, so the video keeps playing. Thank you, Roman Borodavkin, for #1007 and PR #1013.",
      },
      {
        title: "Arc’s space menu and Light mode",
        items: [
          "A right-click under the sidebar’s rows opens the space’s menu, and Rename Space… opens Arc’s dialog, as in Arc 1.176 (PR #1038, Toni Biočić).",
          "Easels are light in Light appearance, with a white canvas and tool bar (#1042, manonstreet).",
          "The Live Calendar, mail and recent-pages card is light in Light mode (#992, Bo-Han Lai).",
          "The Boost editor’s buttons darken under the pointer and the panel drags by its header (#1045, manonstreet).",
        ],
        media: {
          src: "/releases/0.1.61/space-menu.mp4",
          poster: "/releases/0.1.61/space-menu.jpg",
          alt: "A right-click on the empty sidebar under Studio’s tabs opens the space’s menu: Change Space Icon…, Rename Space…, Edit Theme Color… and more. Rename Space… opens Arc’s dialog, “Rename ‘Studio’”, where Design is typed, and the sidebar reads Design",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Extensions",
        items: [
          "Claude in Chrome reaches Claude Code with nothing imported from Chrome, and loses it when Allow local agents to control Cra goes off (#920, Vivek Bheda; PR #997, Toni Biočić).",
          "An extension’s side panel opened for one tab hides on other tabs and comes back with its tab, as in Chrome (PR #996, Toni Biočić).",
          "AdGuard Browser Assistant finds AdGuard for Mac with nothing imported (#1009, Brandon Williams).",
          "Requests from extensions reach tabs opened while Cra was still looking for them (PR #1027, Roman Borodavkin).",
          "Settings ▸ Extensions shows each extension’s logo, and on Safari’s engine pinned extensions open their popup in a window and the Site Control Center has the Extensions grid.",
        ],
      },
      {
        title: "Also new",
        items: [
          "Settings ▸ General ▸ “Switch tabs from behind other apps”: one click on a sidebar tab while another app is in front opens it. Off, the click only brings Cra forward, as in Arc (#1015, Andreas Schäfer).",
          "Settings ▸ Advanced ▸ “Swipe between spaces in the sidebar” can be switched off (#1003, Tarık Kavaz).",
          "Automatic Picture in Picture can also start when you switch to another space (#1044, Stanly; discussion #986, Brady Sewall).",
          "Importing from another browser brings what you typed there, so ⌘T completes a site’s name as it did (#809, Ido S.).",
          "“what’s new”, “changelog” or “release notes” in ⌘T offers Release Notes (#1025, Kawaiiosaurus).",
          "⌃Tab with a Peek open switches to the recent tab (#1026, Rafael Polanco).",
          "Links ⌘-clicked from a pinned tab or a favorite group in Today too (#999, Brady Sewall).",
          "A favorite dragged out of the window opens in a new window there (#1005, Aneesh Melkot).",
          "Library ▸ Media finds pictures older than the newest 500, and each window keeps its own search (PRs #1030 #1033, Lev Khoroshansky).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "A Little Window no longer turns white after a while when a tab manager tries to put its page to sleep (#811, Rafael Polanco).",
          "A link Air Traffic Control sends to a space opens in the window already showing that space (#1006, PR #1012, Roman Borodavkin).",
          "A Peek opens as fast on a 5K display as on a small one (#989, Ethan), and its swipe away moves as far as Arc’s.",
          "Automatic Picture in Picture starts when another window covers Cra a moment after it loses focus (#1043, Stanly).",
          "⌘E with the sidebar hidden slides it out and opens the Site Control Center (#995), and a closed side panel leaves no resize cursor behind (#994), Evert van Brussel.",
          "While websites are dark, a page loading for the first time gets a black bar, not a white one (#1024, Barnav M.).",
          "The command bar keeps the row the arrows head for when a late answer comes in, and a deleted row takes its completion with it (PRs #1028 #1033, Lev Khoroshansky).",
          "A title a page sets just after its load goes into History (PR #1029, Lev Khoroshansky).",
          "A Little Window’s archived pages are suggested only on its own profile (#1019, EzraNz).",
          "Yabai’s window opacity no longer brings an empty Chrome window back behind Cra’s (#1008, Jimy).",
          "The Spaces cards in the Library scroll smoothly sideways (#1022, sherpascott).",
          "A window or video that fails to go into full screen lays out as a window again (PRs #1035 #1036, Toni Biočić).",
          "The Now Playing player keeps its artwork beside the title in a narrower sidebar, and with Translucent sidebar on it’s see-through like the sidebar (whyady).",
          "Two macOS users on one Mac sync as two Macs.",
          "Crash fixed: a site’s service worker answering a page in the back/forward cache.",
        ],
      },
    ],
    changes: {
      added: [
        "Tab height and Text size, Space header switch (discussion #637), Fit more in a narrow sidebar (discussion #988, tronic1983)",
        "Web Store Boost with Add to Cra (PR #1001, Toni Biočić), Switch tabs from behind other apps (#1015, Andreas Schäfer)",
        "Drop on a collapsed space’s name to pin (#1014, John Lago), auto PiP on space switch (#1044, Stanly)",
      ],
      changed: [
        "Little Window links skip a window playing video (#1007, PR #1013, Roman Borodavkin)",
        "Space menu and Rename Space as Arc 1.176 (PR #1038, Toni Biočić), light Easels and Previews (#1042 #992)",
        "Extension side panels per tab (PR #996), Claude in Chrome with Claude Code (#920, PR #997, Toni Biočić)",
      ],
      fixed: [
        "White Little Window (#811, Rafael Polanco), Peek on 5K (#989, Ethan), auto PiP when covered (#1043, Stanly)",
        "⌘E with a hidden sidebar and side panel cursor (#994 #995, Evert van Brussel), dark loading bar (#1024, Barnav M.)",
        "Command bar and History (PRs #1028 #1029 #1033, Lev Khoroshansky), full screen (PRs #1035 #1036, Toni Biočić)",
      ],
    },
  },
  {
    version: "0.1.60",
    date: "2026-11-30",
    title: "Native dialogs, RSS folders",
    lede: "A page’s alerts, confirms and prompts come up as native macOS sheets over the pane that asked, feeds become live folders, and Peek, the Library and permission prompts move the way Arc’s do.",
    summary:
      "0.1.60 shows a page’s alert(), confirm() and prompt() as native macOS sheets over the pane that asked, as in Arc. RSS and Atom feeds become live folders, a Peek swipes away with two fingers, permission requests ask in Arc’s popover under the address field, and closing a tab or a Peek with unsaved work asks “Leave site?” first. Settings gains Compact tabs, Open folders on cards and Group links you ⌘-click; Picture in Picture stays where two fingers leave it and takes ← → and Space; Cra imports Arc’s splits as splits and any browser’s bookmarks file; sync carries easels; and the glass traffic lights are back on macOS 26. Thank you, Roman Borodavkin, Moumen Et-taibi, Toni Biočić, Benton Raymer, Lev Khoroshansky, 0xJeu, Hritish Mahajan, Davide Conte, Quinn Battersby, Andrei Yakuta, Aksel and Gilad S., for the pull requests; and Gilad S., Angga G. Pratama, EzraNz, bowhead, Judah, Falchion, 98719pear, Abhishek Kanani, Satoshi Morita, Eduardo Merino, Chris Coyier, Jasjyot, Haoyang Wu, adhiboud, dantecoding, calebcng, Vivek Bheda, Yusril Muttaqien, papurikamac-ops, Lefteris Kiourtsidakis, dhruvsheth10, dkapo88 and Davide Conte for the reports.",
    sponsors: [
      { login: "sirlaughalot90", name: "Jan Schaller" },
      { login: "annihalated", name: "Nihal Sahu" },
      { login: "maiksuke", name: "Mairon Mihkelsoo" },
      { login: "michalcerny", name: "Michal Černý" },
    ],
    highlights: [
      {
        title: "A page’s dialogs as native sheets",
        body: "alert(), confirm() and prompt() come up as macOS sheets over the pane that asked, with the site’s name, as in Arc, in a split, a Peek and a Little Window too. Thank you, Roman Borodavkin, for #951 and PR #965.",
        media: {
          src: "/releases/0.1.60/dialog-sheet.mp4",
          poster: "/releases/0.1.60/dialog-sheet.jpg",
          alt: "In a split with a Field notes draft on the left and Wikipedia on the right, a click on Discard draft brings down a native macOS sheet, “127.0.0.1:8766 says: Discard this draft? You can’t undo this.”, centred over the left pane only; OK empties the draft and the page says Draft discarded",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "RSS and Atom live folders",
        body: "A feed’s address makes a live folder of its newest posts, found from a site’s own page too, with Fetch Interval, Item Limit and Time Range in its menu. Thank you, Moumen Et-taibi, for discussion #874 and PR #960.",
        media: {
          src: "/releases/0.1.60/rss-folder.mp4",
          poster: "/releases/0.1.60/rss-folder.jpg",
          alt: "The Command Bar opens, “rss” brings up New RSS Live Folder, and ↩ shows the Add an RSS Live Folder sheet. webkit.org is typed and added, and a WebKit folder appears at the top of the pinned tabs and fills with the WebKit blog’s newest posts",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Peek, Library and prompts, as in Arc",
        body: "Gilad S. compared Cra and Arc frame by frame in #942, #943 and #944, and they now move the same way. Thank you, Gilad S.",
        lead: true,
        items: [
          "Two fingers to the right on the page around a Peek swipe it away, and ⇧⌘T brings a closed Peek back from the pointer.",
          "Closing a tab or a Peek whose page has unsaved work asks “Leave site?” first, and Cancel keeps it.",
          "Permission requests ask in Arc’s popover, hanging from the address field’s site controls, with Arc’s question. Automatic Picture in Picture no longer asks a second time in Chrome’s own prompt.",
          "The Library slides in over the space, which shrinks and fades under it, and incognito windows swipe into a Library of their own.",
          "The theme editor grows and fades in from where you opened it, over the page blurred behind its card.",
          "A dragged tab keeps its size and offers a split only after resting on a tab. A right-click on the sidebar’s top opens the space’s menu, and one on the URL field Arc’s address menu.",
          "Translate says Translated and offers Use Original; Developer Mode keeps Refresh (Ignore Cache) per site and has Arc’s “i” over http.",
          "Arc’s planet, pizza and skull space icons, extension popups with Arc’s title bar and round corners, and tab tooltips as Arc’s.",
        ],
      },
      {
        title: "New in Settings",
        items: [
          "Settings ▸ Tabs ▸ Compact tabs puts rows and favorites closer together (discussion #637, dkapo88; PR #956, Hritish Mahajan).",
          "Settings ▸ Tabs ▸ Open folders on cards puts an open folder and its rows on a coloured card (#971, Abhishek Kanani).",
          "Settings ▸ Links has a picture for every switch, with Air Traffic Control first.",
        ],
        media: {
          src: "/releases/0.1.60/folder-cards.mp4",
          poster: "/releases/0.1.60/folder-cards.jpg",
          alt: "The Studio sidebar with the Launch and Reading list folders open: with Open folders on cards switched on, each open folder and its tabs sit on a rounded card, then Compact tabs brings the rows and favorites closer together",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Links you ⌘-click, grouped",
        body: "With Settings ▸ Links ▸ Group links you ⌘-click on, ⌘-clicking a link in a Today tab puts that tab and the new one in a folder in its place, and every link ⌘-clicked from it joins the folder. When only one tab is left, the folder goes away again; rename it to keep it (#999).",
        media: {
          src: "/releases/0.1.60/link-groups.mp4",
          poster: "/releases/0.1.60/link-groups.jpg",
          alt: "Copenhagen on Wikipedia in the Personal space: ⌘-clicking Denmark makes a Group 1 folder in the Copenhagen tab’s place holding Copenhagen and Denmark, then ⌘-clicking Zealand and Øresund Bridge adds each to the end of the folder while Copenhagen stays in front",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Picture in Picture",
        // no clip: needs a real two-finger trackpad swipe
        lead: true,
        body: "Two fingers leave the window where they let go, and only a flick throws it into a corner. Click it and ← → skip 15 seconds and Space plays or pauses. It stays on screen when AeroSpace shows another workspace. Thank you, bowhead, for #886, Roman Borodavkin for PRs #969, #968 and #973, and Lev Khoroshansky for PR #972.",
      },
      {
        title: "Downloads",
        body: "Library ▸ Downloads names a finished file by its kind and site, “Movie from pixabay.com”, a file downloaded again is one row, and a running one reads “4.7/24.0 MB · 12s”. What you download in an incognito window stays there and is never kept. A file dragged out of the downloads tray onto the sidebar opens as a tab. Thank you, Angga G. Pratama, for #898 and #899, and Benton Raymer for PR #912.",
        media: {
          src: "/releases/0.1.60/library-downloads.mp4",
          poster: "/releases/0.1.60/library-downloads.jpg",
          alt: "The Library slides in on Downloads, and the pointer moves down three rows that name each file by its kind and site: Inter-4.1.zip “Zip Archive from githubusercontent.com”, Rectangle0.85.dmg “Disk Image from githubusercontent.com” and python-3.13.1-macos11.pkg “Archive from python.org”",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Arc’s split views import as splits, with their panes, widths and names, not as a “Split” folder (#979, dhruvsheth10).",
          "Import ▸ Bookmarks takes the bookmarks .html file any browser exports (#928, Satoshi Morita).",
          "Sync carries easels and their pictures, and so do Export and Import (PR #894, Andrei Yakuta).",
          "⇧-click in an incognito window opens a Peek over it, and a link never leaves incognito (#907, EzraNz).",
          "Open Passwords in ⌘T and ⌥⌘P open the space’s saved passwords, searched for the site you’re on (#905, adhiboud).",
          "A typed file path opens the file (#900, Haoyang Wu; PR #940, 0xJeu).",
          "⌘-click a row in the Back or Forward history menu opens it in a new tab (PR #916, Benton Raymer).",
          "⇧⌘T puts a closed tab back where it was, ⌘-clicked tabs follow “Open background tabs below the current tab”, and Open All on blocked pop-ups keeps the page’s order (PRs #970 #953 #955, Toni Biočić).",
          "The Segments and Original icons have Gilad S.’s white border round the C, and Settings ▸ Icon shows each icon as macOS draws it, glass included (PR #935, Gilad S.).",
          "⌘T puts a space whose name starts with what you type first, and a space’s row reads “Focus on” (PR #911, Toni Biočić).",
          "Selected text dropped on the tab list opens a search for it (#926, papurikamac-ops).",
          "File ▸ Blank Window opens on the profile of the space it came from (#954, discussion #728, Eduardo Merino).",
          "⌥-click on a sidebar tab opens it in Split View with the open one (#922, Chris Coyier).",
          "Clear Site Data and Refresh shows in the reload menu only for sites in Developer Mode (discussion #518, PR #963, Davide Conte).",
          "For agents: page_drag strokes through a path of points, page_upload confirms on GitHub’s comment box, and a windowless page’s permission requests, dialogs, closed tabs and cancelled downloads settle (PRs #959 #977, #976 #982 #983 #984, 0xJeu).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "The glass traffic lights are back on macOS 26: 0.1.59 was built in a way that gave it macOS 14’s flat ones (#876, Falchion; #950, 98719pear).",
          "A focused one-colour sidebar on macOS Dark uses Arc’s darker material, and the Quit box’s ↩ sits in the middle of its key on a 1x screen (#876, Falchion; PR #931, Aksel).",
          "Quit and the other confirmation sheets are light in Light mode (#990, Judah).",
          "The click that brings Cra forward from behind another app only does that, as in Arc (#947, Judah).",
          "Bitwarden’s extension reaches the Bitwarden app with nothing imported, so Unlock with biometrics works (#918 #920, calebcng and Vivek Bheda).",
          "Profiles load when Cra’s data folder is a link to another disk (#906, dantecoding).",
          "iCloud sync at launch no longer hangs Cra (#957, Davide Conte).",
          "Typing a sentence with an accent in ⌘T no longer lags (#974, PR #975, Davide Conte).",
          "Sync no longer leaves a split with no panes, and an address typed after Add Split View opens in the new pane (#921 #923, Chris Coyier).",
          "Shift + mouse wheel switches spaces, and so does a side wheel smoothed by a scrolling tool (#925, Yusril Muttaqien; #746, Jasjyot; PR #945, Roman Borodavkin).",
          "A removed extension stays removed after a relaunch (#938, Lefteris Kiourtsidakis; PR #991, Roman Borodavkin).",
          "A pinned tab keeps its own app’s icon on a host that serves several (#909, PR #919, Benton Raymer).",
          "Zooming shows only Cra’s toast, not Chrome’s bubble beside it (#964, 0xJeu).",
          "The hidden sidebar comes out at the edge of an unfocused Cra window too, and at a page margin under 5 pt it rests on the page’s edge (PR #936, Quinn Battersby; PR #961, Lev Khoroshansky).",
          "A tab’s speaker stays on through a quiet moment and goes 2 s after the sound stops (PR #962, Lev Khoroshansky).",
          "Opening an easel or Capture no longer stalls the window.",
          "Crashes fixed: opening ⌘T on a macOS 27.2 beta, closing many tabs at once, Picture in Picture over some videos, and removing a pinned extension while another profile’s window is in front.",
        ],
      },
    ],
    changes: {
      added: [
        "Native page dialogs (#951, PR #965, Roman Borodavkin), RSS live folders (#874, PR #960, Moumen Et-taibi)",
        "Compact tabs (PR #956, Hritish Mahajan), folder cards (#971, Abhishek Kanani), Group links you ⌘-click",
        "Bookmarks file import (#928, Satoshi Morita), Open Passwords (#905, adhiboud), easels in Sync (PR #894, Andrei Yakuta)",
      ],
      changed: [
        "Peek swipe, Leave site?, permission popover, Library swipe, theme editor (#942 #943 #944, Gilad S.)",
        "PiP placement and keys (#886, bowhead; PRs #968 #969 #972, Roman Borodavkin, Lev Khoroshansky)",
        "Library downloads, incognito downloads (#898 #899, Angga G. Pratama), Arc splits import (#979, dhruvsheth10)",
      ],
      fixed: [
        "Glass traffic lights (#876 #950, Falchion, 98719pear), light dialogs (#990), click from behind (#947), Judah",
        "Bitwarden (#918 #920), symlinked data folder (#906), iCloud launch hang and accent lag (#957 #974, Davide Conte)",
        "Split sync and Add Split View (#921 #923, Chris Coyier), Shift + wheel (#925), removed extensions (#938)",
      ],
    },
  },
  {
    version: "0.1.59",
    date: "2026-11-28",
    title: "Ask ChatGPT, skip the ads",
    lede: "⌘T and ⌥⌘G start a ChatGPT message, as in Arc Max. Ad blocking reaches YouTube’s video ads and pages in Safari’s engine, Capture has Arc’s editor, the Boost wheel is Arc’s, and Cra imports from Crest.",
    summary:
      "0.1.59 puts ChatGPT in the Command Bar, with ⌥⌘G for a new message, as in Arc Max. Ad blocking now takes out YouTube’s video ads and X’s and Instagram’s promoted posts, works in pages that open in Safari’s engine, and lets a page scroll again after it hides a consent wall. Capture ▸ Edit opens Arc’s image editor, the Boost editor’s wheel is Arc’s, Cra imports from Crest, Air Traffic Control follows links and redirects, and Cra has a new icon that follows the Dock’s styles. Thank you, Gilad S., Chintan Goyal, Daddio, Elia Orsini, Nawazish Khan, Aashish Vinu, Andrei Yakuta, Moumen Et-taibi and 0xJeu, for the pull requests; and Daniel McDonald, Balajitechlabs, Judah, Falchion, sandro_lpld, Ammiel Yawson, EzraNz, 23Aaron, stevenyang406, bowhead, sugarbun, Vibhas Reddy, Wladimir, whyady, Jared, Patrick Bassner, Davide Conte, Anoninz, PiunikaWeb, Macstein23 and Lucas Losantos for the reports.",
    sponsors: [
      { login: "AmmDuncan", name: "Ammiel Yawson" },
      { login: "its-julian", name: "Julian" },
      { login: "quape", name: "quape" },
    ],
    highlights: [
      {
        title: "ChatGPT in the Command Bar",
        body: "Type in ⌘T and Ask ChatGPT is one of the rows: ↩ on it opens ChatGPT with what you typed already sent. ⌥⌘G opens a new ChatGPT message from anywhere, as in Arc Max. Thank you, Daniel McDonald, for #828.",
        media: {
          src: "/releases/0.1.59/chatgpt.mp4",
          poster: "/releases/0.1.59/chatgpt.jpg",
          alt: "Over the Typography article on Wikipedia, ⌘T opens and “how to pair fonts” is typed. ↓ twice moves to the third row, “how to pair fonts” with Ask ChatGPT at its end, and ↩ opens chatgpt.com in the tab, which starts answering the question",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Ads gone from more places",
        // no clip: what blocking does is what a real site no longer shows, and ads change from load to load
        lead: true,
        items: [
          "Filter lists’ scriptlets and procedural hiding run, so YouTube’s in-stream video ads and X’s and Instagram’s promoted posts go (#845, Balajitechlabs).",
          "Pages that open in Safari’s engine block with the same lists, scriptlets and site switch as every other page (Macstein23).",
          "A page that hid a consent dialog or an adblock notice scrolls again, and empty ad slots close up (PRs #827 #861, Daddio).",
          "Advanced… groups the optional lists, and each list says how many rules it has (PR #830, Daddio; #849, Balajitechlabs).",
          "Cra’s own filter helper no longer shows in chrome://extensions, where it could be switched off by mistake (#844).",
          "Settings ▸ Privacy ▸ DNS over HTTPS names each provider’s address and offers Cloudflare’s malware filter (PR #826, Daddio; #133, Wladimir).",
        ],
      },
      {
        title: "Capture, with Arc’s editor",
        body: "Edit on a capture opens Arc’s image editor, the Easel’s pens, shapes and text over the picture, ready to copy or save. Capture (⇧⌘2) and Capture Image… work in a Little Window too, and its ring stays readable on dark pages. Thank you, Balajitechlabs, for #851 and #850, sandro_lpld for #835 and Nawazish Khan for PR #857.",
        media: {
          src: "/releases/0.1.59/capture-edit.mp4",
          poster: "/releases/0.1.59/capture-edit.jpg",
          alt: "On the Typography article, Capture greys the page and a region is dragged over the Trajan type specimen. In the menu beside it the pointer clicks Edit: the capture opens large in Arc’s editor with its tools along the bottom. The circle tool puts a red circle on the Q, and the arrow tool draws a blue arrow pointing at it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s Boost wheel",
        body: "The Boost editor’s colour wheel is Arc’s, frame, ring colours, dot grid and handles included, and its small handle moves on its own to set the hue that dark parts of the page take. A boosted site’s page opened from a link, a popup or a redirect gets its Boost, and a page with no background of its own stays readable when the Boost inverts it. Thank you, Elia Orsini, for PRs #889, #890 and #846, sugarbun for #478, and Chintan Goyal for #869 and PR #871. The gallery has new Boosts for YouTube, MDN and Fandom, thank you, Aashish Vinu, for PRs #832, #833 and #834.",
        media: {
          src: "/releases/0.1.59/boost-wheel.mp4",
          poster: "/releases/0.1.59/boost-wheel.jpg",
          alt: "On the Typography article, New Boost opens the editor beside the page with Arc’s colour wheel. The big handle is dragged around the wheel and the page turns pink, then light blue. Then the small handle is dragged on its own from the top of the wheel down its right side, and the page’s dark text and links turn purple while the background stays blue",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Import from Crest",
        // no clip: needs Crest installed with its data
        lead: true,
        body: "Import… brings Crest’s spaces, favorites, pinned tabs, folders, open tabs and archive, with its sign-ins, passwords and extensions. Thank you, Jared, for discussion #688.",
      },
      {
        title: "A new icon",
        // no clip: the Dock icon isn’t in Cra’s window
        lead: true,
        body: "Cra’s Segments icon is now Gilad S.’s Icon Composer icon, and on macOS 26 it follows the Dock’s Default, Dark, Clear and Tinted styles. Settings ▸ Icon shows the icon the Dock shows. Thank you, Gilad S., for PRs #690 and #863, and 23Aaron, EzraNz and stevenyang406 for #739, #865 and #884.",
      },
      {
        title: "Air Traffic Control follows links",
        // no clip: needs a route and a live redirect chain
        lead: true,
        body: "A link opened in a new tab goes to its route’s space, through redirects too, client-side ones included, and a navigation inside an open tab stays in that tab, as in Arc. A link’s tab you’ve already left moves on its own, marked unread, and the window stays where you are. An address typed in ⌘T that a route sends to another profile counts in that profile’s history. Thank you, Chintan Goyal, for #868 and PRs #872 and #887, and EzraNz for #864.",
      },
      {
        title: "Zoom with Arc’s steps",
        body: "⌘+ and ⌘− take Chrome’s steps, 110 %, 125 % and on, and every zoom change shows Arc’s toast with the percentage. ⌘0 also undoes a trackpad pinch. Thank you, Balajitechlabs, for #856, and Judah for #825.",
        media: {
          src: "/releases/0.1.59/zoom-toast.mp4",
          poster: "/releases/0.1.59/zoom-toast.jpg",
          alt: "On the Typography article, Zoom In twice shows Arc’s zoom toast at the top of the window, first 110 % then 125 %, with − + and Reset, as the page grows. Actual Size brings it back to 100 % with the toast once more",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Settings ▸ Tabs ▸ Player with artwork shows the sidebar’s player as a slim bar with the cover, title and artist. The player says Live on a YouTube live stream and shows Bandcamp’s album cover (discussion #761, whyady).",
          "A double-click on a space’s or a folder’s name renames it, as one on a tab does (PiunikaWeb).",
          "The Library button’s downloads list lights up the download under the pointer, and shows it picked while pressed or dragged out (#896, Lucas Losantos).",
          "Settings ▸ Extensions comes in sections, and Share across Profiles… lets you pick the profiles, one of them holding the data they all share (discussion #595, Anoninz).",
          "Help ▸ Troubleshooting ▸ Open Task Manager opens Chrome’s, even with no tab in front, and Settings ▸ Shortcuts can give it ⇧⎋ (#855, Balajitechlabs).",
          "The site menu has Clear Site Data beside Clear Cache and Clear Cookies (#853, Balajitechlabs).",
          "Search engines you add get their keyword in ⌘T and one can be the default, as in Arc (#854, Balajitechlabs).",
          "Hover a pull request in a GitHub live folder for its checks, as in Arc (#837, PR #838, 0xJeu).",
          "Settings ▸ Advanced ▸ Agents sets how long an agent stays on screen, and an agent working out of sight shows only its face (discussions #862 and #579, Patrick Bassner and Davide Conte).",
          "A dragged folder ticks the trackpad at each new place, as a tab does (#883, bowhead).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "A Little Window opened from another app’s link no longer comes up white on macOS 27 (#848, Balajitechlabs).",
          "1Password’s extension reaches the 1Password app with nothing imported (#847, Balajitechlabs).",
          "⌘W again and again goes back through the Favorites you visited, not back and forth between the two newest (#870, sandro_lpld).",
          "Back to Tab on a shared Favorite’s Picture in Picture returns to the space it came from (#843, Ammiel Yawson; PR #858, Nawazish Khan).",
          "The capture menu, the Back and Forward history menu and the sidebar’s ••• menu are light in Light mode (#822, Judah).",
          "The sidebar button and ← → ↻ line up with the traffic lights, the Quit box’s keys have Arc’s size, and on macOS Dark an unfocused window’s sidebar goes darker, as in Arc (#876, Falchion).",
          "A text field in a Cra dialog is focused when it opens and takes paste (PR #873, Moumen Et-taibi).",
          "A download that’s still running no longer shows Cancelled, for example after its tab closed (#895).",
          "Little Window’s Open in <space> keeps the page as it is (#852, Balajitechlabs).",
          "Remove… in Settings ▸ Extensions opens the extension’s page in a profile that has it (#842).",
          "An extension’s popup moves with its page through a whole drag (#786).",
          "⌘W on a Favorite keeps its page, as in Arc (#841, Vibhas Reddy).",
          "Picking a browser to import from no longer stalls the window while Cra reads it (PR #836, Andrei Yakuta).",
          "Switching appearance right after a Favorite’s preview closed no longer crashes Cra.",
        ],
      },
    ],
    changes: {
      added: [
        "ChatGPT in the Command Bar, ⌥⌘G (#828, Daniel McDonald)",
        "Capture ▸ Edit (#851, Balajitechlabs), Capture in Little Windows (#835, sandro_lpld; PR #857, Nawazish Khan)",
        "Import from Crest (#688, Jared), Player with artwork (#761, whyady), Task Manager, Clear Site Data (#855 #853, Balajitechlabs)",
        "Ad blocking for YouTube video ads (#845, Balajitechlabs) and Safari-engine pages",
      ],
      changed: [
        "Boost wheel as Arc’s (PRs #889 #890 #846, Elia Orsini; #478, sugarbun); Boosts on linked pages (#869, Chintan Goyal)",
        "Air Traffic Control follows links and redirects (#868, PRs #872 #887, Chintan Goyal; #864, EzraNz)",
        "New icon (PRs #690 #863, Gilad S.; #739 #884, 23Aaron, EzraNz, stevenyang406), zoom steps and toast (#856, Balajitechlabs; #825, Judah)",
        "Filter list groups, consent walls, ad slots, DNS over HTTPS (PRs #826 #827 #830 #861, Daddio)",
      ],
      fixed: [
        "White Little Window on macOS 27 (#848), 1Password (#847), Balajitechlabs",
        "⌘W through Favorites (#870, sandro_lpld), PiP Back to Tab (#843, Ammiel Yawson; PR #858, Nawazish Khan)",
        "Light menus (#822, Judah), sidebar alignment and dark unfocused sidebar (#876, Falchion), dialog paste (PR #873, Moumen Et-taibi)",
        "Downloads shown Cancelled (#895), extension Remove (#842), popup drag (#786)",
      ],
    },
  },
  {
    version: "0.1.58",
    date: "2026-11-26",
    title: "One switch for ads",
    lede: "Blocking ads and trackers is one switch, Standard or Strict, with a pause for one site. A Web Store extension can go to every profile, Cra imports from Phi, and ⌘T holds fifteen rows and undoes what you typed.",
    summary:
      "0.1.58 makes ad and tracker blocking one switch, Standard or Strict, with every filter list, your own rules and a pause for one site there for whoever wants them. A Chrome Web Store extension can be shared with every profile, and Cra imports from Phi. ⌘T holds fifteen rows, ⌘Z undoes typing in it and a click outside closes it at once. Favorites work as in Arc 1.174: ⌘-click gives the page its own tab, ⌘W takes a Favorite home and ⌘Z brings back one just removed. Easels share as a link, screenshots show up in the Library, a Little Window’s strip takes the page’s colour, and a mail link no longer opens Little Windows without end. Thank you, Daddio, Aleksey Shelementev, Elia Orsini and Onur Ugur, for the pull requests; and Alvin, Anoninz, Brady Sewall, Satoshi Morita, Judah, Ido S., Vibhas Reddy, Boris Smiyan, Koji Hayashi, John Lago, Abhishek Kanani, Tsunehito Tomita, 23Aaron, EzraNz, MotasR, MbpMelborp, sandro_lpld and PiunikaWeb for the reports.",
    highlights: [
      {
        title: "Ad blocking, Standard or Strict",
        body: "Settings ▸ Privacy has one Block ads and trackers switch, on by default, and one choice under it. Standard blocks well-known ad and tracker servers and rarely gets in a page’s way; Strict adds EasyList and EasyPrivacy and catches more. Advanced… has every list one by one for those who know them: a catalog of 45 lists, off until you pick one, a list by its address, and your own rules, element hiding included. Ad Blocking in the site menu pauses it on one site. Thank you, Daddio, for PR #791, and Alvin for #507.",
        media: {
          src: "/releases/0.1.58/ad-blocking.mp4",
          poster: "/releases/0.1.58/ad-blocking.jpg",
          alt: "Settings ▸ Privacy is open over the Studio space, with Block ads and trackers on and Blocking on Standard. The pointer moves to Strict and clicks it: Strict turns blue and the line under it changes to say Strict also blocks what EasyList and EasyPrivacy know about",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "One extension, every profile",
        // no clip: sharing installs from the Chrome Web Store into signed-in profiles
        lead: true,
        body: "Settings ▸ Extensions says under each extension which profiles have it. Share… on a Chrome Web Store extension installs it in every profile, profiles made later too, and each keeps its own settings for it, as in Arc. Its Profiles menu takes it out of one profile, Stop Sharing leaves each install as that profile’s own, and Remove takes it out of all of them. Thank you, Anoninz, for discussion #595.",
      },
      {
        title: "Import from Phi",
        // no clip: needs Phi installed with its data
        lead: true,
        body: "Import… in Settings ▸ Advanced brings Phi’s spaces, pinned pages, folders and Favorites, with its sign-ins, passwords and extensions, as from Arc. A space on another of Phi’s profiles lands on a Cra profile. Open tabs stay in Phi. Thank you, Brady Sewall, for #802.",
      },
      {
        title: "⌘T: fifteen rows, and ⌘Z",
        body: "The command bar holds fifteen rows and shows five, as Arc’s does: ↓ past the fifth slides the list a row at a time, so the rest of the history matching what you typed is in reach. ⌘Z undoes what you typed in it and ⇧⌘Z types it again, and a click outside the bar closes it however soon after ⌘T it comes. Thank you, Judah, for #805 and #807, and Ido S. for #809.",
        media: {
          src: "/releases/0.1.58/cmdt-fifteen-rows.mp4",
          poster: "/releases/0.1.58/cmdt-fifteen-rows.jpg",
          alt: "Over crabrowser.app, ⌘T opens and “type” is typed: the bar shows five rows, a search for type and four visited Wikipedia pages. ↓ walks down the rows, and past the fifth the list slides up a row at a time, bringing Type metal, Typesetting, Typeface, Type design and Typeface anatomy into view, the selected page’s address filling the field",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Favorites, as in Arc 1.174",
        body: "A ⌘-click on a Favorite gives its page a Today tab of its own at the top and keeps the Favorite open, back on its pinned page. ⌘W on a Favorite that has wandered off takes it back to its pinned page, and ⌘Z right after Remove Favorite puts it back where it was, with its colour, icon and panes. Thank you, Onur Ugur, for PR #808, Satoshi Morita for #801, sandro_lpld for #804 and PiunikaWeb for #806.",
        media: {
          src: "/releases/0.1.58/favorite-cmd-click.mp4",
          poster: "/releases/0.1.58/favorite-cmd-click.jpg",
          alt: "The Wikipedia Favorite is open on the Typography article, away from its pinned page. The pointer ⌘-clicks its tile: a Typography tab appears at the top of Today, under New Tab, and the Favorite goes back to Wikipedia’s Main Page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Little Windows in the page’s colour",
        body: "A Little Window’s strip takes the page’s colour, as a window’s toolbar and Peek do, and its address, buttons and menu read on it. Thank you, Aleksey Shelementev, for #810 and PR #813.",
        media: {
          src: "/releases/0.1.58/little-window-colour.mp4",
          poster: "/releases/0.1.58/little-window-colour.jpg",
          alt: "Over Are.na in the Studio space, a Little Window opens on crabrowser.app and its strip, with the address and Open in Studio, turns the page’s blue. ⌘W closes it, and a second Little Window opens on Linear, whose strip is the page’s black",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Double-click the sidebar’s edge",
        body: "A double-click on the sidebar’s edge sets Arc’s default width at once, as Arc’s does. Thank you, Judah, for #819, and Elia Orsini for PR #824.",
        media: {
          src: "/releases/0.1.58/sidebar-edge-double-click.mp4",
          poster: "/releases/0.1.58/sidebar-edge-double-click.jpg",
          alt: "The pointer takes the sidebar’s edge and drags it out about a hundred points, the page narrowing beside it. A double-click on the edge snaps the sidebar back to Arc’s default width in a single frame",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Share Easel… copies a crabrowser.app link that carries the whole easel, pictures shrunk to fit; anyone with Cra adds a copy from it, as Arc did on arc.net.",
          "Screenshots and screen recordings you take show up in the Library button’s downloads list for a day, ready to drag onto a page, as in Arc. The Media button’s Screenshots tick turns it off.",
          "A pinned extension’s menu has Arc’s site access line: when you click it, on this site, or on all sites (#695, John Lago).",
          "A pinned tab dragged out of the window stays in its place, its folder too, and the new window opens a copy, as in Arc (#219, MbpMelborp).",
          "DevTools take the keys back after the element picker, and their hidden windows stay out of Mission Control (#778, PR #812, Aleksey Shelementev).",
          "The MCP server can open a tab in Split View beside another, without moving your window (PR #799, Elia Orsini).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "With Cra as the Mac’s mail app, a mailto: link no longer opens Little Windows without end until Cra froze (#821, Vibhas Reddy).",
          "A download with Cra on a second display no longer swipes the main display off a full-screen app (#774, Boris Smiyan).",
          "Live Calendar reads a signed-in Google Calendar’s events again (#817, Koji Hayashi).",
          "The Japanese Kana and Eisu keys switch the input source in the command bar, the find bar and a tab’s rename field again (#794, Tsunehito Tomita).",
          "The sidebar’s + menu is light in Light mode and dark in Dark mode, as Arc’s (#822, Judah).",
          "No dead space between the sidebar’s ← → ↻ and the sidebar button: a click there hits one (#818, Judah).",
          "A Favorite closed with ⌘W leaves the ⌃Tab switcher, as in Arc (#784, Abhishek Kanani).",
          "Cra’s icon follows the Dock’s Dark, Clear and Tinted styles (#739, 23Aaron and EzraNz).",
          "An extension’s popup stays in its frame through a whole drag (#786, MotasR), and a popup an extension opens by itself shows every time.",
        ],
      },
    ],
    changes: {
      added: [
        "Ad blocking: Standard or Strict, every list under Advanced…, a pause per site (PR #791, Daddio; #507, Alvin)",
        "Share a Web Store extension with every profile (#595, Anoninz)",
        "Import from Phi (#802, Brady Sewall)",
        "Share Easel…, screenshots in the Library, MCP Split View (PR #799, Elia Orsini)",
      ],
      changed: [
        "⌘T: fifteen rows (#805), quick click closes (#807), Judah; ⌘Z (#809, Ido S.)",
        "Favorites: ⌘-click (#801, Satoshi Morita; PR #808, Onur Ugur), ⌘W goes home, ⌘Z after Remove",
        "Little Window strip in the page’s colour (#810), DevTools keys (#778), Aleksey Shelementev",
        "Sidebar edge double click (#819, PR #824, Elia Orsini), site access line (#695, John Lago), pinned tab tear-off (#219, MbpMelborp)",
      ],
      fixed: [
        "Mail links looping Little Windows (#821, Vibhas Reddy)",
        "Downloads on a second display (#774, Boris Smiyan), Live Calendar (#817, Koji Hayashi), Kana and Eisu (#794, Tsunehito Tomita)",
        "+ menu in Light mode (#822), header dead space (#818), Judah; ⌃Tab after ⌘W (#784, Abhishek Kanani)",
        "Icon styles (#739, 23Aaron, EzraNz), extension popups (#786, MotasR)",
      ],
    },
  },
  {
    version: "0.1.57",
    date: "2026-11-25",
    title: "Hand it to your iPhone",
    lede: "The page in front of you is offered to your iPhone, as Safari’s is. ⌘T forgets a page you don’t want suggested, Arc’s toast says when tabs were archived, and a ⌘-click on Back opens the page in a new tab.",
    summary:
      "0.1.57 offers the page in front to your iPhone through Handoff, as Safari and Chrome do, and lets ⌘T delete a visited page from the profile’s history with Arc’s Delete Suggestion. Arc’s “Auto archived N tabs” toast says when tabs were archived while you were away, and sync keeps a setting or a tab you looked at on one Mac. A ⌘-click on Back or Forward opens that page in a new tab, the theme editor’s pad is Arc’s, ⌘T finds sidebar folders by name, and Obsidian Web Clipper stops asking to open Obsidian. Thank you, Aleksey Shelementev, Andrei Yakuta, Elia Orsini, sfwn and Hritish Mahajan, for the pull requests; and MotasR, davidpoteet, Abhi Kanani, Parth K, Daniel McDonald, Louis Cuvelier and Chris Coyier for the reports.",
    highlights: [
      {
        title: "Handoff to your iPhone",
        // no clip: Handoff shows on the iPhone, not in Cra’s window
        lead: true,
        body: "The page in front is offered to your iPhone, as Safari’s and Chrome’s are: open the app switcher on the iPhone and the page is there. An incognito window’s page never is. macOS’s own Handoff switch, in General ▸ AirDrop & Handoff, turns it off. Thank you, MotasR, for #745.",
      },
      {
        title: "Delete Suggestion in ⌘T",
        body: "Hover a visited page’s row in the command bar for Arc’s ✕, or press ⌥⌘⌫, and the page leaves the profile’s history, Chromium’s too, so it isn’t suggested again, even after a restart. Tabs, archived tabs, searches and commands stay. Thank you, MotasR, for #779.",
        media: {
          src: "/releases/0.1.57/delete-suggestion.mp4",
          poster: "/releases/0.1.57/delete-suggestion.jpg",
          alt: "Over Wikipedia’s Helvetica article, ⌘T opens and “bauhaus” is typed: the bar lists three visited Wikipedia pages. The pointer rests on Bauhaus Dessau Foundation, an ✕ shows at the end of its row, and a click on it takes the row out, leaving Bauhaus and Bauhaus Archive",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s auto-archive toast",
        body: "Tabs archived while nobody was looking, overnight or across an update, used to leave an emptier sidebar and nothing said. Now Arc’s “Auto archived N tabs” toast comes up once you’re back at Cra, and a click on it opens Archived Tabs. With sync on, a setting changed on one Mac stays when the other wrote its own, and a tab you looked at on one Mac isn’t archived by the other. Thank you, Chris Coyier, for the report.",
        media: {
          src: "/releases/0.1.57/auto-archive-toast.mp4",
          poster: "/releases/0.1.57/auto-archive-toast.jpg",
          alt: "Cra sits behind another app after archiving two old Today tabs. A click in its sidebar brings it forward and “Auto archived 2 tabs” comes up at the page’s top right; a click on the toast opens the Library’s Archived Tabs, where OKLCH Color Picker and Instrument Serif are listed under Today",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘-click Back for a new tab",
        body: "A ⌘-click on Back or Forward opens that page in a new tab in front, as in Arc, and the tab you clicked keeps its page. Back in the new tab closes it again. ⌘[ and the Go menu still go back in the tab. Thank you, Daniel McDonald, for #797.",
        media: {
          src: "/releases/0.1.57/cmd-click-back.mp4",
          poster: "/releases/0.1.57/cmd-click-back.jpg",
          alt: "A Today tab on Wikipedia’s Helvetica article, reached from Bauhaus and Swiss Style. The pointer ⌘-clicks the back arrow: Swiss Style (design) opens in a new tab above it, at the top of Today and in front, and the Helvetica tab below keeps its page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s theme pad",
        body: "The theme editor’s pad is Arc’s: full colour at the centre and paler toward the rim, so dragging a colour outward softens it, and a knob reaches as far as Arc’s. A knob just placed can be grabbed straight away. Thank you, Abhi Kanani, for #754.",
        media: {
          src: "/releases/0.1.57/theme-pad.mp4",
          poster: "/releases/0.1.57/theme-pad.jpg",
          alt: "In the Studio space’s theme editor, a click on the orange swatch puts a full orange knob near the pad’s centre and turns the sidebar orange. The knob is grabbed at once and dragged toward the rim, where the colour pales to cream with the sidebar, then back to the centre, where it is full orange again",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘T finds your folders",
        body: "Type the name of a folder in the space you’re in and ⌘T lists it; Return opens it in the sidebar, with the folders around it. A folder named as typed comes first, and a letter or two never pushes your tabs out of the list. Thank you, sfwn, for #777.",
        media: {
          src: "/releases/0.1.57/folder-in-command-bar.mp4",
          poster: "/releases/0.1.57/folder-in-command-bar.jpg",
          alt: "In the Studio space, ⌘T opens and “reading list” is typed: the closed Reading list folder comes first with “Show in Sidebar”. Return closes the bar and the folder opens in the sidebar, showing Typography and Color theory",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "An app link asks with Chrome’s “Always allow <site> to open links of this type”, so Obsidian Web Clipper stops asking every time (#785, MotasR).",
          "An extension’s ⌘ shortcut works while a page has the keyboard, as in Chrome and Arc: Obsidian Web Clipper’s ⌘⇧O, or any ⌘ key set for an extension (#744, MotasR).",
          "A row with no icon, one that never loaded, asks its site for the icon in the background, never into your local network from a public site (#760, Andrei Yakuta).",
          "Little Windows: a link from another app opens in the window you’re using (#764), a link opens in the profile you picked for its site there last, as in Arc (#768), and another profile opens the link the window opened, not where its redirects ended (#763), Aleksey Shelementev.",
          "DevTools: Network opens on the Network panel, the first Inspect arms the element picker, and DevTools take the keyboard (#776, Aleksey Shelementev).",
          "“Edit the address in place” works with the toolbar shown: a click on the toolbar’s address edits it there.",
          "The T3 Code tile in Settings ▸ Advanced turns on for T3 Code (Beta) and (Nightly) too (#787, Elia Orsini), and the MCP server can search your tabs (#796, Elia Orsini).",
          "Cra builds with Xcode 27 (#780, Aleksey Shelementev).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "⌘W on a Favorite playing sound closes it, as in Arc 1.174, so the video stops (#803).",
          "Close Tab in a Favorite’s menu closes it, as in Arc (#766, Hritish Mahajan).",
          "Importing from Arc brings your spaces when its sidebar file holds an older, empty spaces list first, not one empty “Space” (#749, davidpoteet).",
          "An extension’s popup stays with its window while you drag it, and takes clicks after (#786, MotasR).",
          "Hovering the sidebar’s New Tab row darkens it like any row, instead of turning it white like the selected tab (#788, Parth K).",
          "With no tab selected, a drag on the empty page no longer moves the window, as in Arc (#800, Louis Cuvelier).",
          "A space’s icon in a Little Window’s Open in menu reads on its tile (#798, Aleksey Shelementev).",
          "Closing a Safari-engine tab while its video goes full screen no longer crashes Cra.",
        ],
      },
    ],
    changes: {
      added: [
        "Handoff to your iPhone (#745, MotasR)",
        "Delete Suggestion in ⌘T (#779, MotasR)",
        "Arc’s auto-archive toast (Chris Coyier)",
        "⌘-click Back or Forward opens a new tab (#797, Daniel McDonald)",
        "⌘T finds folders (#777, sfwn), app links’ Always allow (#785, MotasR), MCP tab search (#796, Elia Orsini)",
      ],
      changed: [
        "Arc’s theme pad (#754, Abhi Kanani)",
        "Site icons for rows that never loaded (#760, Andrei Yakuta)",
        "Little Windows and DevTools (#763, #764, #768, #776, Aleksey Shelementev)",
        "Edit the address in place with the toolbar; T3 Code (Beta) and (Nightly) (#787, Elia Orsini)",
      ],
      fixed: [
        "Sync: a setting or a looked-at tab lost to the other Mac",
        "Extension ⌘ shortcuts over a page (#744), popups on drag (#786), MotasR",
        "Favorites: ⌘W with sound (#803), Close Tab (#766, Hritish Mahajan)",
        "Arc import’s empty space (#749, davidpoteet), New Tab hover (#788, Parth K), empty card drag (#800, Louis Cuvelier)",
        "Open in menu icon (#798), a WebKit full-screen crash, Xcode 27 (#780)",
      ],
    },
  },
  {
    version: "0.1.56",
    date: "2026-11-25",
    sponsors: [
      { login: "joodaloop", name: "Judah" },
      { login: "farmerpaul", name: "Farmer Paul" },
      { login: "davidpoteet", name: "davidpoteet" },
    ],
    title: "Streaming that finds its engine",
    lede: "A streaming site Chromium can’t play moves to Safari’s engine by itself, still signed in. Discord stays signed in, ⌘T searches all your history, and the Library slides in as Arc’s does. Reports from twenty-two people are in this one.",
    summary:
      "0.1.56 moves a site whose protected video Chromium can’t play to Safari’s engine by itself, still signed in, and keeps Discord signed in when a tab closes or a second one opens. ⌘T searches every page the profile has visited and keeps to the window’s space, the Library slides in and out as Arc’s does, and a setting gives the player the space’s colour. Imports bring every tab and bookmark with its icon and say what was left out, and the engine is Chrome 159.0.8154.45, with the fix for a critical security bug. Thank you, Andrei Yakuta and Hritish Mahajan, for the pull requests; and Parth K, Rafael Polanco, Louis Cuvelier, Md Rubel Amin, whyady, John Lago, rabbit-roger, MotasR, Chandraprakash Darji, kcussiefil, 23Aaron, Falchion, Quinn Battersby, Farmer Paul, Daniel McDonald, Abhishek Kanani, xEsk, Ammiel Yawson, Judah and nckh_ for the reports.",
    highlights: [
      {
        title: "Streaming moves to Safari’s engine by itself",
        // no clip: needs a streaming account whose Widevine licence Chromium is refused
        lead: true,
        body: "When a site’s protected video won’t play in Chromium (its Widevine licence refused or never answered, or its keys not allowed to play), Cra moves the site to Safari’s engine, which plays it with FairPlay, and reopens the page there still signed in: its cookies go with it. Sites built on Shaka Player are caught too. Turning its Safari’s Engine switch off in the Site Control Center keeps the site in Chromium, and sites you set yourself, incognito windows and mixed pages are never moved.",
      },
      {
        title: "Discord stays signed in",
        // no clip: needs a signed-in Discord account
        lead: true,
        body: "Closing a tab now lets the page say goodbye, as Chrome’s ⌘W does, so Discord writes its sign-in back before it goes and ⇧⌘T brings it back signed in. Cra still never asks “Leave site?”, as Arc never does. A second Discord tab opens signed in too: a page now sees its own column as its window, not Cra’s whole window with the sidebar. Thank you, Parth K and Rafael Polanco, for #705.",
      },
      {
        title: "⌘T searches all your history",
        // no clip: rows from a long history; the demo profile has none
        body: "The command bar asks the profile’s whole history as you type, as Arc’s does, not only the 5,000 newest pages, and history is no longer cut at 90 days. It keeps to the window’s space by default, as Arc does (Settings ▸ Advanced ▸ Only this space’s tabs), and its tab list follows a space change under the open bar. Thank you, Hritish Mahajan, for #730; Louis Cuvelier, for #716; and Md Rubel Amin, for #721.",
      },
      {
        title: "The Library slides in",
        body: "The Library button, ⇧⌘L and the Library’s back arrow slide it in and out on the swipe’s spring, as Arc’s do, from a hidden sidebar too, where it used to appear at once with the tab list showing through. Thank you, Md Rubel Amin, for #726.",
        media: {
          src: "/releases/0.1.56/library-slide.mp4",
          poster: "/releases/0.1.56/library-slide.jpg",
          alt: "With the sidebar hidden over Wikipedia’s Typography article, the pointer brings the floating sidebar out and clicks the Library button: the Library slides in from the window’s edge and lands docked, and its back arrow slides it out again to the hidden sidebar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The player in your space’s colour",
        body: "Settings ▸ General ▸ Player in the space’s colour gives the now-playing cards the sidebar’s own colour with a selected tab’s white over it, instead of Arc’s white or black. Arc’s look stays the default; this one isn’t in Arc. Thank you, whyady, for the idea (#366).",
        media: {
          src: "/releases/0.1.56/player-colour.mp4",
          poster: "/releases/0.1.56/player-colour.jpg",
          alt: "In the dark Personal space, Settings ▸ General ▸ Player in the space’s colour is switched on and the sidebar’s black now-playing player turns the space’s purple; switching to Weekend turns it green, and Studio a light lavender",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Imports bring everything",
        // no clip: needs another browser’s data on the Mac
        items: [
          "Tabs and bookmarks come over whatever their address, as from Arc; only Cra’s own cra: pages stay behind (#742, Andrei Yakuta).",
          "Each tab brings its icon from the other browser’s disk: Yab’s icons, Arc’s cache and every browser’s Favicons database (#748, Andrei Yakuta).",
          "Each import tile reads how many of its items came over, “N of M”, and lists what was left out and why (#747, Andrei Yakuta).",
          "From Yab with “Pins in every space” on, a space’s own favorites come over, and the shared ones go to the spaces that share sign-ins (#734, Andrei Yakuta).",
          "Cra’s first launch reads no other browser’s folder, so macOS no longer shows “Data Access Blocked” (#757, nckh_).",
        ],
      },
      {
        title: "Also new",
        items: [
          "A right-click on a pinned extension adds the extension’s own menu items and Remove from Cra, as Arc’s menu does (#695, John Lago).",
          "An extension’s own keyboard commands reach it, as in Chrome (#701, rabbit-roger), and a key Cra’s menu can’t use in that window goes to the extension, so Obsidian Web Clipper’s ⌘⇧O works (#744, MotasR).",
          "⌘W in an extension’s popup closes the popup, not the tab behind it, as in Arc (#727, Chandraprakash Darji).",
          "⌘W on a Favorite deselects it and its page keeps running, as in Arc (#740, Hritish Mahajan).",
          "A click on Picture in Picture with Cra in the background brings Cra forward without its window, so a pinch resizes it, as in Arc (#741, kcussiefil).",
          "The Segments icon follows macOS’s icon style (Dark, Clear, Tinted) in the Dock again; picked icons stay as drawn (#739, 23Aaron).",
          "The engine is Chrome 159.0.8154.45, with the fix for the critical CVE-2026-134401 (#750).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "An extension’s toolbar popup runs on the page under its button, so uBlock Lite no longer says “not a website” (#731, Falchion).",
          "Bitwarden’s toolbar button opens Chrome’s own popup again, not a 48 pt window of its own (#752, Quinn Battersby).",
          "Live Calendar’s Join card comes up once and stays during a call, and Cra in the background no longer comes over the app you’re in every 30 seconds (#758, Farmer Paul).",
          "Resting the pointer on the Library’s recent downloads no longer shows the names of the tabs under the list (#770, Daniel McDonald).",
          "A light favicon on ⌘T’s selected row, such as GitHub’s white octocat, shows in the row’s colour instead of as a blank white square (#755, Abhishek Kanani).",
          "Moving straight to the folder above or below shows its preview, as any other folder does (#743, xEsk).",
          "Closing the last Little Window on a desktop stays on that desktop (#738, Ammiel Yawson), and closing one from Slack leaves the browser window behind the app you’re in (#659, Rafael Polanco).",
          "A picked app icon no longer goes on Cra.app, where it broke the app’s signature; one an earlier Cra put there comes off (#724, Judah).",
          "On macOS 15, Quit Cra? and the other dialogs round their corners with their sheet, with no white showing (#753, Judah).",
          "The Site Control Center’s arrow has the panel’s fill, so the two are one shape, as in Arc (#723, Md Rubel Amin).",
          "⌘T history from before 0.1.53 keeps to its own profile’s spaces (#729, #732, Hritish Mahajan).",
          "A white page opened from a dark website gets a white toolbar again, not a black one until a reload.",
          "The toolbar buttons’ hover on a light bar is Arc’s own (#694, John Lago).",
        ],
      },
    ],
    changes: {
      added: [
        "Protected video moves to Safari’s engine by itself, signed in",
        "Player in the space’s colour (#366, whyady)",
        "Import: “N of M” and what was left out (#747), icons from disk (#748), any address (#742), Andrei Yakuta",
        "Pinned extension’s own items and Remove from Cra (#695, John Lago), extension commands (#701, rabbit-roger; #744, MotasR)",
      ],
      changed: [
        "⌘T searches the profile’s whole history (#730, Hritish Mahajan), keeps to the space (#716, Louis Cuvelier), follows a space change (#721, Md Rubel Amin)",
        "The Library slides in and out (#726, Md Rubel Amin)",
        "⌘W: closes an extension popup (#727, Chandraprakash Darji), deselects a Favorite (#740, Hritish Mahajan)",
        "PiP click brings Cra forward (#741, kcussiefil), Segments follows the icon style (#739, 23Aaron)",
        "Engine Chrome 159.0.8154.45 (CVE-2026-134401)",
      ],
      fixed: [
        "Discord signed out on tab close or a second tab (#705, Parth K, Rafael Polanco)",
        "“Data Access Blocked” on first launch (#757, nckh_), Yab pins (#734, Andrei Yakuta)",
        "Extension popups: “not a website” (#731, Falchion), Bitwarden 48 pt (#752, Quinn Battersby)",
        "Join card every 30 s (#758, Farmer Paul), downloads tooltips (#770, Daniel McDonald), white favicon (#755, Abhishek Kanani)",
        "Folder preview (#743, xEsk), Little Windows (#738, Ammiel Yawson; #659, Rafael Polanco), icon signature and dialog corners (#724, #753, Judah)",
        "Site Control Center arrow (#723), old history’s profile (#729), dark-site toolbar, light-bar hover (#694)",
      ],
    },
  },
  {
    version: "0.1.55",
    date: "2026-11-23",
    title: "Arc’s link preview",
    lede: "Hovering a link shows Arc’s capsule and holding a key says what a click will do, ⌘E picks an extension, and ⌘S reflows the page as the sidebar slides. Reports from twenty people are in this one.",
    summary:
      "0.1.55 shows Arc’s link preview: a black capsule under a hovered link, and holding ⇧, ⌥ or ⌘ says whether a click opens it in Peek, Split View or a new tab. ⌘E is Arc’s extension picker, ⌘S resizes the page as the sidebar slides, a Margin slider sets the room round the pages, and Arc’s icon set comes with Cra’s C. A right-click on a pinned extension shows Arc’s menu, ⌃` steps back in the tab switcher, each profile keeps its own “Archive tabs after”, and spell check can be turned off. On Intel Macs Cra opens without “Apple could not verify”, ⌥← and ⌥→ reach the page again, a sleeping tab no longer flashes white, and Google Meet’s Picture in Picture comes back on screen. Thank you, Provok, for the icons; and Falchion, Chandraprakash Darji, whyady, John Lago, saivan, Jp10080, MotasR, neolytic, rabbit-roger, Anoninz, tommy71101, Evert van Brussel, kcussiefil, Judah, Md Rubel Amin, shylock-wu, EzraNz, Abhishek Kanani, Aksel and achjqz for the reports.",
    highlights: [
      {
        title: "Arc’s link preview",
        body: "Hovering a link shows Arc’s black capsule at the window’s bottom, with the address cut to what matters. Hold a key and it says what a click will do: ⇧ “Open … in Peek”, ⌥ “in Split View”, ⌘ “in a new tab”, following what Cra will actually do with that click. Thank you, Falchion, for #689.",
        media: {
          src: "/releases/0.1.55/link-preview.mp4",
          poster: "/releases/0.1.55/link-preview.jpg",
          alt: "Hovering the Features link on crabrowser.app shows a black capsule with its address at the window’s bottom left; holding ⇧, then ⌥, then ⌘ changes it to “Open … in Peek”, “in Split View” and “in a new tab”",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘E picks an extension",
        body: "⌘E is Arc’s extension picker: hold ⌘ and tap E to ring the next extension in the Site Control Center, then let go to open its popup. Esc while ⌘ is held lets it go without opening anything. Thank you, Chandraprakash Darji, for #709.",
        media: {
          src: "/releases/0.1.55/extension-picker.mp4",
          poster: "/releases/0.1.55/extension-picker.jpg",
          alt: "With ⌘ held, E opens the Site Control Center beside the sidebar with Color Picker ringed; two more taps ring Sticky Notes and Word Count, and letting go of ⌘ opens Word Count’s popup",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘S reflows the page",
        body: "Hiding or showing the sidebar with ⌘S resizes the page on every frame as the sidebar slides, as Arc does, so the page reflows with it instead of jumping by the sidebar’s width at the end. Thank you, Falchion, for #613.",
        media: {
          src: "/releases/0.1.55/sidebar-reflow.mp4",
          poster: "/releases/0.1.55/sidebar-reflow.jpg",
          alt: "On a Wikipedia article ⌘S slides the sidebar away and the article’s text reflows to the wider page as it goes; ⌘S again slides it back and the text narrows with it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A margin you set",
        body: "Settings ▸ General ▸ Pages ▸ Margin sets the room round the pages from 1 pt to Arc’s 10 pt, and at a narrow margin the page’s corners follow the window’s so they stay inside it. It isn’t in Arc. Thank you, whyady, for the idea (#366).",
        media: {
          src: "/releases/0.1.55/margin-slider.mp4",
          poster: "/releases/0.1.55/margin-slider.jpg",
          alt: "In Settings ▸ General ▸ Pages the Margin slider is dragged from 10 pt down to 1 pt, and the page behind grows out to the window’s edges, then back to 10 pt",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s icons, with Cra’s C",
        body: "Settings ▸ Icon lists Arc’s own icons after Segments, in Arc’s order (Original, Candy, Hologram, Neon, Fluted Glass, Schoolbook, Colorful, Canary and Early Birds), each redrawn around Cra’s C by Provok. Picking Segments after another icon puts Segments back in the Dock. Thank you, Provok, for the icons.",
        media: {
          src: "/releases/0.1.55/arc-icons.mp4",
          poster: "/releases/0.1.55/arc-icons.jpg",
          alt: "Settings ▸ Icon lists Arc’s icon set with Cra’s C; Candy and then Neon are picked, and the list scrolls on through Fluted Glass, Schoolbook, Colorful, Canary, Early Birds and Midnight",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "A right-click on a pinned extension shows Arc’s menu: its name, Options, Unpin, Manage Extension, View Web Permissions, and Cra’s icon choices under Icon (#695, John Lago).",
          "⌃` steps back through the tab switcher’s cards, and ⌃⇧` forward again, as in Arc (#696, saivan).",
          "Each profile has its own “Archive tabs after” in Settings ▸ Profiles, as in Arc (#693, Jp10080).",
          "Settings ▸ Profiles ▸ Check spelling while typing turns spell check off (#715, MotasR).",
          "⌥⌘← on the first space brings the Library in, as a swipe does (#707, neolytic).",
          "Edge to edge, a double click on the page’s top zooms the window, as the strip above the page does with a margin (#685, neolytic).",
          "An extension’s popup sits inside its window’s border with rounded corners, Inspect keeps it open, and a shortcut that opens it works without Global scope, as in Chrome (#701, rabbit-roger).",
          "Edit Pinned URL… and Replace Pinned URL with Current are back beside Rename…, without a submenu (#600, Anoninz).",
          "A Cra.app replaced while Cra runs, as brew upgrade --greedy does, offers “An update is ready! Click to restart”.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "On Intel Macs Cra opens without “Apple could not verify Cra”, and the app inside the disk image carries its own notarization ticket, so it opens offline the first time (#720, tommy71101).",
          "⌥← and ⌥→ typed on the keyboard reach the page again, for YouTube’s chapters and moving by word; a mouse’s side buttons still go back and forward (#714, Evert van Brussel).",
          "A tab woken from sleep no longer shows white before a dark site draws, and a Peek or new tab of a dark site shows black until it draws (#712, Chandraprakash Darji).",
          "Out of the Library, the next space’s tabs no longer flash past the sidebar’s edge (#679, kcussiefil; #717, Judah).",
          "The slid-out sidebar stays under its address panel, and a click on its empty space closes the panel or ends the edit, as in Arc (#691, #692, Md Rubel Amin).",
          "The toolbar buttons’ hover shows on a light bar (#694, John Lago).",
          "A merged pull request leaves a GitHub live folder even when its tab is on one of its own pages (#697, shylock-wu).",
          "Mission Control and App Exposé leave a full-screen video in full screen (#698, EzraNz).",
          "View ▸ Appearance’s Light or Dark reaches every space’s sidebar, as in Arc (#700, Abhishek Kanani).",
          "Google Meet’s Picture in Picture let go past the screen’s edge slides back on screen, and switching spaces leaves a playing video in its tab (#702, #703, Aksel).",
          "After a Peek’s Expand, Add to Split or the page closing it, the sidebar’s address is the tab’s again (#706, achjqz).",
          "The command bar shows a long address from its start, as in Arc.",
          "Two crashes from your reports are gone: a page that closes itself while loading, and an extension on a reused page process.",
        ],
      },
    ],
    changes: {
      added: [
        "Arc’s link preview with ⇧/⌥/⌘ hints (#689, Falchion)",
        "⌘E extension picker (#709, Chandraprakash Darji)",
        "Margin slider (#366, whyady), Arc’s icon set with Cra’s C (Provok)",
        "Pinned extension menu (#695, John Lago), ⌃` in the tab switcher (#696, saivan)",
        "Archive timer per profile (#693, Jp10080), spell check switch (#715, MotasR)",
      ],
      changed: [
        "⌘S reflows the page as the sidebar slides (#613, Falchion)",
        "⌥⌘← on the first space opens the Library (#707, neolytic), edge-to-edge double click zooms (#685, neolytic)",
        "Extension popups: border, Inspect, shortcuts (#701, rabbit-roger)",
        "Pinned URL rows beside Rename… (#600, Anoninz)",
      ],
      fixed: [
        "Intel Gatekeeper warning, offline first launch (#720, tommy71101)",
        "Keyboard ⌥←/⌥→ (#714, Evert van Brussel), white flash on slept tabs (#712, Chandraprakash Darji)",
        "Library swipe flash (#679, kcussiefil; #717, Judah), sidebar address panel (#691, #692, Md Rubel Amin)",
        "Toolbar hover on light bars (#694), live folder PRs (#697), Mission Control full screen (#698), Appearance (#700)",
        "Meet PiP and space switches (#702, #703, Aksel), Peek address (#706, achjqz), two crashes",
      ],
    },
  },
  {
    version: "0.1.54",
    date: "2026-11-22",
    title: "A glass sidebar",
    lede: "Any theme can turn to glass over the desktop, space gradients run the way Arc’s do, and Easels undo and resize. Four pull requests from three people and reports from fourteen are in this one.",
    summary:
      "0.1.54 adds Translucent sidebar, which turns any theme, presets included, to glass over the desktop and the page, and edge-to-edge pages can keep their rounded corners. A space’s gradient runs from the window’s top left at 45° and blends as Arc’s does, an Auto space keeps its colour while macOS is dark, and the Library rail’s tiles look and play as Arc’s. Space swipes land as quickly as Arc’s and settle from where your fingers left. On an Easel ⌘Z undoes canvas edits, and shapes and text boxes resize. A web tab’s menu has Cast…, a page that asks to cast opens Arc’s Cast dialog, and the icon you pick goes on Cra.app in Finder too. Tabs no longer come back twice after a relaunch, Little Windows opened from Slack close back to Slack, and two crashes from your reports are gone. Thank you, Devi Prasad Tripathy, Dhiren Sacher and Peter Nielsen, for the pull requests; and whyady, Phil Bayer, 98719pear, John Lago, Falchion, neolytic, EzraNz, Sayor Debbarma, Rafael Polanco, franvz9, Elia Orsini, Brady Sewall, Smartfridge457 and Dhiren Sacher for the reports.",
    highlights: [
      {
        title: "A glass sidebar",
        body: "Settings ▸ General ▸ Sidebar ▸ Translucent sidebar turns any theme, presets included, to glass: the desktop shows through the sidebar and the window around the page, darker on a dark theme and paler on a light one, and the floating sidebar lets the page show through. It stays glass while the window is in the background, and Reduce transparency turns it flat. It isn’t in Arc and is off until you turn it on. Thank you, whyady, for the idea (#366).",
        media: {
          src: "/releases/0.1.54/glass-sidebar.mp4",
          poster: "/releases/0.1.54/glass-sidebar.jpg",
          alt: "Settings ▸ General ▸ Translucent sidebar is switched on and the sidebar turns to glass over the desert wallpaper; Settings closes, and switching to the dark Personal space shows the darker glass",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Rounded corners edge to edge",
        body: "With pages edge to edge, Settings ▸ General ▸ Pages ▸ Rounded corners keeps the page’s round corners, at the window’s own radius, with no margin or shadow. Thank you, Phil Bayer, for the idea (#582).",
      },
      {
        title: "Gradients like Arc’s",
        body: "A space’s gradient runs from the window’s top left at 45° and blends its colours the way Arc does, where Cra’s ran top to bottom. It follows the window as it resizes and while you page between spaces. A window with no tab follows Arc’s appearance too, faint on Dark over a light theme instead of white. Thank you, 98719pear, for #669.",
      },
      {
        title: "Auto keeps its colour in the dark",
        body: "An Auto space keeps its colour while macOS is dark, as Arc on Automatic does: a pastel stays a muted pastel with dark text instead of turning near-black. Spaces saved before change without being edited. Thank you, John Lago, for #677.",
      },
      {
        title: "Arc’s Library rail",
        body: "The Library rail’s tiles take Arc’s washes, labels and press, and their icons have two colours from the space’s theme and play once when their page is picked. Thank you, Devi Prasad Tripathy, for the pull request (#668).",
        media: {
          src: "/releases/0.1.54/library-rail.mp4",
          poster: "/releases/0.1.54/library-rail.jpg",
          alt: "In the Library, the pointer picks Media, Easels, Spaces, Boosts and Archived Tabs in the rail; each tile’s two-colour icon plays once as its page opens",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Space swipes like Arc’s",
        body: "A swipe between spaces settles with Arc’s quicker spring, from wherever your fingers left the sidebar, without a jolt, and the window’s tint moves with it. Thank you, Falchion, for #613.",
      },
      {
        title: "Undo and resize on Easels",
        body: "On an Easel ⌘Z undoes canvas edits and ⇧⌘Z redoes them, where it used to reopen a closed tab. Shapes resize from any edge and text boxes from their corners, as in Arc 1.174, and a text box keeps the width you drag it to. Thank you, Dhiren Sacher, for #680 and the pull request (#681).",
        media: {
          src: "/releases/0.1.54/easel-resize-undo.mp4",
          poster: "/releases/0.1.54/easel-resize-undo.jpg",
          alt: "On an Easel a rectangle is drawn, dragged larger by its corner, then ⌘Z puts it back to its first size and a second ⌘Z removes it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Cast from a tab",
        body: "A web tab’s right-click menu has Cast…, which shows the tab and opens the Cast dialog for it. Arc’s tab menu has no Cast row; this one was asked for on X. A page that asks to cast now opens Arc’s Cast dialog at the page’s top edge, not Chrome’s media controls.",
        media: {
          src: "/releases/0.1.54/tab-cast.mp4",
          poster: "/releases/0.1.54/tab-cast.jpg",
          alt: "Right-clicking a tab in the sidebar and choosing Cast… opens the Cast tab dialog on the page’s top edge, looking for devices",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Your app icon in Finder",
        body: "The app icon you pick in Settings now goes on Cra.app too, so Finder, /Applications and Spotlight show it, as Arc does, and it comes back after an update. Picking Segments takes it off. Asked for on X.",
      },
      {
        title: "Also new",
        items: [
          "A double click on the toolbar’s empty part zooms the window, or does what macOS is set to do on a title bar, as in Arc (#685, neolytic).",
          "⌘L on a local page that shows the developer bar edits it in place, its suggestions dropping across the page, as in Arc (#663, EzraNz).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Tabs a space had open come back once after a relaunch, not twice in the background (#683, Sayor Debbarma).",
          "A Little Window opened from Slack closes back to Slack, from its close button too and after a second link, not to the browser window (#659, Rafael Polanco).",
          "A Peek closes back into its link when the page has redrawn the link while the Peek was open (#682, franvz9).",
          "A mail link from a window a page opened goes to Mail, and the empty window closes, as in Chrome (#684, Elia Orsini).",
          "An incognito window lists, pins and runs only the extensions its profile allows in incognito (#620, Brady Sewall, Falchion).",
          "Each tab imported from Arc keeps its own icon, not the one its site’s other tabs share (#673, Smartfridge457; pull request #678, Devi Prasad Tripathy).",
          "Pop-up menus on a page open on their control after the window is dragged to another display (pull request #672, Peter Nielsen).",
          "Cra no longer leaves a “part of Cra stopped unexpectedly” message after an update, and no longer quits when a text field in a popover loses focus: the two most reported crashes since 0.1.52.",
        ],
      },
    ],
    changes: {
      added: [
        "Translucent sidebar (#366, whyady) and rounded corners edge to edge (#582, Phil Bayer)",
        "Easel undo and resize (#680, PR #681, Dhiren Sacher)",
        "Tab menu ▸ Cast…, app icon on Cra.app",
        "Toolbar double click zooms (#685, neolytic)",
      ],
      changed: [
        "Arc’s 45° gradients and empty card (#669, 98719pear), Auto in the dark (#677, John Lago)",
        "Arc’s Library rail (PR #668, Devi Prasad Tripathy)",
        "Space swipes with Arc’s spring (#613, Falchion)",
        "Page cast requests open Arc’s Cast dialog",
        "⌘L on a local page edits the developer bar (#663, EzraNz)",
      ],
      fixed: [
        "Tabs restored twice (#683, Sayor Debbarma)",
        "Little Windows from Slack (#659, Rafael Polanco), Peek into a redrawn link (#682, franvz9)",
        "Mail links from pop-ups (#684, Elia Orsini), incognito extensions (#620, Brady Sewall, Falchion)",
        "Arc import tab icons (#673, PR #678), menus after a display drag (PR #672, Peter Nielsen)",
        "Two crash groups: helper after an update, popover focus",
      ],
    },
  },
  {
    version: "0.1.53",
    date: "2026-11-21",
    title: "Arc’s address panel",
    lede: "A click on the sidebar’s address opens Arc’s panel, a favorite can wear an emoji, and themes with two or three colours turn see-through. One pull request and reports from sixteen people are in this one.",
    summary:
      "0.1.53 opens Arc’s address panel from the sidebar’s address, hanging from the field instead of the centred bar. Change Icon… on a favorite opens the Emoji | Icon picker, two- and three-colour themes turn see-through with the slider, and the theme editor’s wheels place colours as Arc’s do. Easels go on in every direction and zoom, and text on them takes a colour. In Dark mode the command bar shows the page behind it, a Boost’s colour is Arc’s own and leaves pictures alone, and typing a site’s name completes to the address you type most there. A folder moves to another space from its menu, an open tab joins a split, and ⌥⌘V pastes and goes. Little Windows come out from Mission Control and from behind other apps, ⌘W hands the keys to the next one, and the secure-connections switch no longer blocks your own network. Thank you, 0xJeu, for the pull request; and EzraNz, Gabriel Zanzotti, 98719pear, John Lago, Abhishek Kanani, Jelena Jansson, tenephor, Angga G. Pratama, kattza, Brady Sewall, Falchion, neolytic, Rafael Polanco, Ammiel Yawson, Andy Chong and kcussiefil for the reports.",
    highlights: [
      {
        title: "Arc’s address panel",
        body: "With the address in the sidebar, a click on it opens Arc’s panel hanging from the field, its top left corner on the field’s and as wide as the address, instead of the bar in the middle of the window. Thank you, EzraNz, for #663.",
        media: {
          src: "/releases/0.1.53/sidebar-address-panel.mp4",
          poster: "/releases/0.1.53/sidebar-address-panel.jpg",
          alt: "With the address in the sidebar, a click on crabrowser.app opens Arc’s address panel hanging from the field with the address picked; crabrowser.app/roadmap is typed and Return loads the roadmap",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "An emoji on a favorite",
        body: "Change Icon… on a favorite, or on a tab in the sidebar, opens the same Emoji | Icon picker spaces use, under the tile, as in Arc. The picture choice is still there as the picker’s Image tab, and Use Site Icon goes back to the site’s. Thank you, Gabriel Zanzotti, for #640.",
        media: {
          src: "/releases/0.1.53/favorite-emoji-icon.mp4",
          poster: "/releases/0.1.53/favorite-emoji-icon.jpg",
          alt: "A right-click on the Notion favorite and Change Icon… open the Emoji | Icon | Image picker under the tile, and picking the heart-eyes emoji turns the tile into it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "See-through themes in every colour count",
        body: "A theme with two or three colours now turns see-through as the slider moves, as one colour already did and as in Arc. Before, a gradient was saved as an opaque fill that the slider could only wash out. Thank you, 98719pear, for #596 and #643.",
        media: {
          src: "/releases/0.1.53/theme-see-through.mp4",
          poster: "/releases/0.1.53/theme-see-through.jpg",
          alt: "In the theme editor, the slider of Studio’s two-colour lavender and pink theme is dragged all the way left and back right, and the sidebar goes from almost clear to fully tinted",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s colour wheels",
        body: "Each preset page of the theme editor places the second and third colour as Arc does: Brand, Pastel, Drab and Greyscale put the second straight across the wheel and split a third to either side of it, the other pages keep them 40° either side of the first. Thank you, John Lago, for #632.",
        media: {
          src: "/releases/0.1.53/theme-wheels.mp4",
          poster: "/releases/0.1.53/theme-wheels.jpg",
          alt: "On the Pastel page a swatch gives one peach colour, + adds a pale blue straight across the wheel and + again splits it into two colours either side; the next page’s olive swatch starts again from one colour",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Easels without edges",
        body: "An Easel’s canvas goes on in every direction and zooms, so a board never runs out of room. Thank you, Abhishek Kanani, for #580.",
        media: {
          src: "/releases/0.1.53/easel-endless-canvas.mp4",
          poster: "/releases/0.1.53/easel-endless-canvas.jpg",
          alt: "On the “Weekend in the Faroes” easel the canvas zooms out, scrolls down and right past where the board used to end, then up and left beyond its start, and zooms back in",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Colour for text on an Easel",
        body: "Pick a text, or several, and the colour picker shapes use colours it too. Text with no colour picked stays white. Thank you, Abhishek Kanani, for #658.",
        media: {
          src: "/releases/0.1.53/easel-text-colour.mp4",
          poster: "/releases/0.1.53/easel-text-colour.jpg",
          alt: "A click picks the “Pack a rain shell…” text and the colour picker shows over it; orange, then light blue recolour the text, and it stays blue after a click on the empty canvas",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A see-through command bar in Dark mode",
        body: "In Dark mode the command bar shows the page behind it, as Arc’s does: darker over dark pages and lighter over white ones. Thank you, Jelena Jansson and Abhishek Kanani, for #502.",
        media: {
          src: "/releases/0.1.53/command-bar-dark-see-through.mp4",
          poster: "/releases/0.1.53/command-bar-dark-see-through.jpg",
          alt: "In Dark mode the ⌘T bar opens over Wikipedia’s white Typography page as a dark grey panel with the page faintly behind it, and reads darker over vercel.com’s black page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Boost colours like Arc’s",
        body: "A Boost’s colour tints the page’s text, backgrounds and borders and leaves its pictures alone. It is Arc’s own colour too: each colour keeps its lightness and is mapped between the wheel’s two handles, light colours to the big one and dark colours to the small one. Thank you, tenephor, for #602.",
        media: {
          src: "/releases/0.1.53/boost-colour.mp4",
          poster: "/releases/0.1.53/boost-colour.jpg",
          alt: "On Wikipedia’s Faroe Islands page, dragging the Boost’s colour handle round the wheel tints the text, links and backgrounds orange, blue, pink and green while the Faroese flag keeps its own red, white and blue",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Library shortcuts that toggle",
        body: "Open Library (⇧⌘L) and View Downloads (⇧⌘J) close the Library when pressed on their own page, and a download shows Arc’s ••• when the pointer is on it. Thank you, Angga G. Pratama, for #649.",
        media: {
          src: "/releases/0.1.53/library-downloads-toggle.mp4",
          poster: "/releases/0.1.53/library-downloads-toggle.jpg",
          alt: "⇧⌘J opens Library ▸ Downloads, each download shows ••• as the pointer moves down the list, and ⇧⌘J again closes the Library back to the page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "An open tab joins a split",
        body: "Picking a tab that is already open for Add Split View’s new pane brings it into the split, instead of switching to it and leaving the pane empty. Thank you, kattza, for #645.",
        media: {
          src: "/releases/0.1.53/split-add-open-tab.mp4",
          poster: "/releases/0.1.53/split-add-open-tab.jpg",
          alt: "Add Split View opens an empty pane with the command bar; typing “roadmap” and picking the open Roadmap tab brings crabrowser.app/roadmap into the new pane, and the sidebar’s split row reads “Cra – Free… | Roadmap”",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Move a folder to another space",
        body: "A folder’s right-click menu has Move to ▸ with every space and New Space…, where Arc 1.174 has it. The folder goes to the end of that space’s Pinned with everything in it. Thank you, 0xJeu, for the pull request (#662, #665).",
        media: {
          src: "/releases/0.1.53/folder-move-to.mp4",
          poster: "/releases/0.1.53/folder-move-to.jpg",
          alt: "A right-click on the Launch folder and Move to ▸ Personal take it out of Studio’s pinned tabs, and ⌃2 shows it with its tabs at the end of Personal’s pinned tabs",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Typing a site’s name finds the site",
        body: "Cra now counts how often you type an address, as Chrome does. Typing a site’s name in ⌘T completes to the address you typed most on it, as in Arc, not to one of its open tabs. Thank you, EzraNz, for #667.",
      },
      {
        title: "Also new",
        items: [
          "Edit ▸ Paste and Go (⌥⌘V) opens a copied link as a new tab beside the page, and searches copied text. In a text field it just pastes (#610, EzraNz).",
          "⌘T in a space suggests archived tabs and visited pages from that space’s profile only (#609, EzraNz).",
          "The Default profile can be renamed like the others, and Chromium’s own pages call every profile what Cra does (#666, Angga G. Pratama).",
          "An incognito window is the incognito of the space it was opened from, with that profile’s extensions and their Allow in Incognito, as in Arc (#620, Brady Sewall, Falchion).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "“Always use secure connections” no longer blocks addresses on your own network or Tailscale; it uses Chrome’s balanced mode (#625, neolytic).",
          "VertiTab gets its toolbars back: a Web Store extension Cra copied from another browser now says it’s a normal install (#660, Rafael Polanco).",
          "Extension popups move again when dragged with a real mouse or trackpad, a regression in 0.1.52 (#664, Falchion).",
          "A Little Window picked in Mission Control or App Exposé stays in front, also with the browser window on another desktop (#581, Rafael Polanco).",
          "A click brings a Little Window out from behind another app (#641, Ammiel Yawson), and ⌘W gives the keys to the next Little Window instead of the app it came from (#646, Andy Chong).",
          "Leaving the Library by a swipe or ⇧⌘L no longer flashes the floating sidebar under a resting pointer (#635, kcussiefil).",
          "A site’s permission card sits 12 pt from the page’s top again on a window right under a notched menu bar, not 2 pt lower.",
        ],
      },
    ],
    changes: {
      added: [
        "Arc’s address panel from the sidebar (#663, EzraNz)",
        "Emoji on favorites (#640, Gabriel Zanzotti)",
        "Folder Move to ▸ (#662, PR #665, 0xJeu)",
        "Paste and Go ⌥⌘V (#610, EzraNz)",
        "Endless, zooming Easels and text colour (#580, #658, Abhishek Kanani)",
      ],
      changed: [
        "See-through two- and three-colour themes (#596, #643, 98719pear) and Arc’s colour wheels (#632, John Lago)",
        "See-through Dark command bar (#502, Jelena Jansson, Abhishek Kanani)",
        "Boost colours like Arc’s, pictures untouched (#602, tenephor)",
        "Typed completion, profile-scoped ⌘T (#667, #609, EzraNz)",
        "Library shortcuts toggle (#649, Angga G. Pratama), open tabs join a split (#645, kattza)",
        "Default profile renameable (#666, Angga G. Pratama), incognito follows the space’s profile (#620, Brady Sewall)",
      ],
      fixed: [
        "Local network with secure connections on (#625, neolytic), VertiTab toolbars (#660, Rafael Polanco)",
        "Extension popup drag (#664, Falchion)",
        "Little Windows in Mission Control (#581), from behind other apps (#641) and on ⌘W (#646)",
        "Library swipe flash (#635, kcussiefil)",
      ],
    },
  },
  {
    version: "0.1.52",
    date: "2026-11-20",
    title: "Chrome 159, in the page’s colour",
    lede: "Cra moves to Chrome 159. The toolbar takes the colour of the page you’re on, a Peek uses the sidebar’s address field as in Arc, and an Easel picks several things at once. Four pull requests from three contributors are in this one.",
    summary:
      "0.1.52 moves Cra’s engine to Chrome 159. The toolbar takes the colour of the page’s top right corner when a page loads, as in Arc, a Peek uses the sidebar’s address field when the address lives there, and an Easel picks several items with a drag box or ⌘-click and moves them together. Big sidebars got much faster: at 5,000 tabs, ⌘T, the sidebar, sync and tab sleeping do a fraction of the work, and the archive keeps 10,000 closed tabs. The Tabs menu matches Arc’s, Netflix opens in Picture in Picture, and a tab a call shares is ringed in yellow. Extension popups no longer quit Cra when they open their settings, and they hang under their button again. Thank you, Jelena Jansson, Elia Orsini and Devi Prasad Tripathy, for pull requests; and Wladimir, Angga G. Pratama, Vamshi Krishna Bhoganadham, Abhishek Kanani, 98719pear, Rafael Polanco, John Lago, saivan, kcussiefil, Shubo Li, Andy Chong, Daniel McDonald, Aakef Khan, Brady Sewall, Anvith Reddy Nagulapally, VnctMgnr and Joyce for the reports.",
    highlights: [
      {
        title: "Chrome 159",
        lead: true,
        body: "Cra’s engine is now Chrome 159.0.8154.13, with Chrome’s latest fixes. Eight of Cra’s 67 changes to Chromium moved with it; nothing you use changes (#606).",
      },
      {
        title: "The toolbar takes the page’s colour",
        body: "With the toolbar shown, it takes the colour of the page’s top right corner when the page finishes loading, as Arc does. Before, it took the page’s theme-color, which GitHub and others set to a dark colour over a light page. Thank you, Angga G. Pratama, for #629.",
        media: {
          src: "/releases/0.1.52/adaptive-toolbar.mp4",
          poster: "/releases/0.1.52/adaptive-toolbar.jpg",
          alt: "On crabrowser.app the toolbar is the page’s blue; a click on the VictorKildahl/cra tab loads GitHub and the toolbar turns its black when the load ends, then a click on Instrument Serif – Google Fonts turns it the light blue of the cookie banner across the page’s top",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Peek with the address in the sidebar",
        body: "With the address in the sidebar, a Peek’s card has no bar of its own. The sidebar’s field shows the Peek’s address, and ← → ↻ go back, forward and reload inside the Peek, as in Arc. Thank you, Vamshi Krishna Bhoganadham, for #648.",
        media: {
          src: "/releases/0.1.52/peek-sidebar-address.mp4",
          poster: "/releases/0.1.52/peek-sidebar-address.jpg",
          alt: "With the address in the sidebar, the crabrowser.app link on GitHub’s cra page opens a Peek whose card has no bar while the sidebar’s field changes from github.com to crabrowser.app; a click on that field opens the command bar, crabrowser.app/roadmap loads in the Peek, and the sidebar’s ← takes the Peek back to the home page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Pick several things on an Easel",
        body: "Drag a box on the empty canvas, or ⌘- or ⇧-click, to pick several items, then move, copy, duplicate, colour, layer or delete them together. A long text now wraps and grows instead of being cut off, and Return starts a new line. Thank you, Abhishek Kanani, for #580.",
        media: {
          src: "/releases/0.1.52/easel-select.mp4",
          poster: "/releases/0.1.52/easel-select.jpg",
          alt: "On the “Weekend in the Faroes” easel a drag box from the empty canvas picks a blue rectangle, a yellow circle, an orange rectangle and an arrow, and dragging the blue rectangle moves all four to the right together, still picked",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The Library button moves like Arc’s",
        body: "With the pointer on it, the Library button’s star rises out of its box and turns, the dot moves up and the triangle spins the other way, as in Arc. Thank you, 98719pear, for #608.",
        media: {
          src: "/releases/0.1.52/library-button-hover.mp4",
          poster: "/releases/0.1.52/library-button-hover.jpg",
          alt: "The pointer comes up onto the Library button at the bottom left of the sidebar: its star rises out of the box and turns while the dot and triangle move, it settles back when the pointer leaves, and a second visit plays it again",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Faster with thousands of tabs",
        body: "Wladimir measured where a 5,000-tab profile spends its time and wrote up each fix. All of it is in:",
        items: [
          "⌘T builds its index as the bar opens, on every core, and each keystroke builds rows only for the five it shows (#617, Wladimir).",
          "A page’s new title or favicon rebuilds only the sidebar rows near the screen, about 30 instead of 5,000 (#618, Wladimir).",
          "Sync’s 30-second look does nothing when nothing changed (#615, Wladimir), and a change made here is written 3 s later instead of at the next look (#598, Anvith Reddy Nagulapally).",
          "The archive keeps 10,000 closed tabs instead of 2,000, archives a batch in one pass, and ⌘T searches all of it (#614, Wladimir).",
          "A window keeps its 32 most recent slept pages; older ones close and reload when you show them, and tab sleeping asks at most 16 pages a minute (#616, Wladimir).",
        ],
      },
      {
        title: "Also new",
        items: [
          "The Tabs menu has Arc’s eight rows in its three groups; Cra’s other tab actions keep their shortcuts (#622, Jelena Jansson).",
          "The Space Icon tab has 64 more SF Symbols after Arc’s 56, in a grid that scrolls (Elia Orsini).",
          "Netflix opens in Picture in Picture, View ▸ Picture in Picture works on Paramount+ and the other WebKit tabs, and the picture’s back-to-tab button works (#585, Brady Sewall, Devi Prasad Tripathy).",
          "Fandango at Home plays films in Safari’s engine, signed in, and a protected video on YouTube asks before its page moves there (#588, Brady Sewall, Devi Prasad Tripathy).",
          "A tab a call is sharing is ringed in yellow with a pulsing dot at the front of its row, and other tabs offer “Share this tab instead”, as in Arc (Joyce).",
          "A click on “New Tab Created” opens the tab it announced, as in Arc (#543, Angga G. Pratama).",
          "A typed app address such as todoist:// opens its app (#604, VnctMgnr).",
          "New windows open with the sidebar as you last left it, and ⌘W closes a window with no tab (#644, Angga G. Pratama).",
          "Tidy Tabs leaves tabs loose when the model would give nearly every one a group of its own (#594, Anvith Reddy Nagulapally).",
          "A right-click on a split pane’s ↻ shows the reload menu for that pane, and the Dock menu lists each window once.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "An extension popup that opens its settings or dashboard as a tab no longer quits Cra: Obsidian Web Clipper, LeechBlock NG, Tampermonkey and others (#626, Rafael Polanco, John Lago; #631, saivan; #634, kcussiefil; #653, Shubo Li).",
          "Extension popups hang under their button again, and only dragging a popup moves where it opens. Places you dragged popups to before are forgotten once (#634, kcussiefil).",
          "Chromium’s Light or Dark Mode in chrome://settings stays after a restart and follows Cra’s Appearance (#630, Angga G. Pratama).",
          "⌘W on a video in full screen takes the window out of full screen, as in Arc and Chrome (#636, Andy Chong).",
          "A link from another app opens in a Little Window without bringing the browser window forward, on every display (#607, Rafael Polanco).",
          "The downloads list stays open on the way up from the Library button across the player or What’s New (#575, Daniel McDonald).",
          "Ask on Page answers in plain text when the model won’t quote the page, instead of “Sorry, I encountered an error” (#584, Aakef Khan).",
          "Closing a tab under its sign-in prompt no longer quits Cra, nor does an agent’s Cra --mcp started without stderr.",
          "A Chromium dialog that moves off its window goes back over it, and Site Controls opened with no button under the pointer hang from its sliders button.",
        ],
      },
    ],
    changes: {
      added: [
        "Chrome 159 (#606)",
        "Pick several Easel items (#580, Abhishek Kanani)",
        "Peek uses the sidebar’s address field (#648, Vamshi Krishna Bhoganadham)",
        "Shared-tab ring and “Share this tab instead” (Joyce)",
        "64 more Icon tab symbols (Elia Orsini)",
        "Netflix in Picture in Picture (#585, Brady Sewall, Devi Prasad Tripathy)",
      ],
      changed: [
        "The toolbar takes the page’s colour (#629, Angga G. Pratama)",
        "The Tabs menu is Arc’s (#622, Jelena Jansson)",
        "5,000-tab speed: ⌘T, sidebar, sync, archive, tab sleeping (#614–#618, Wladimir)",
        "Sync writes 3 s after a change (#598, Anvith Reddy Nagulapally)",
        "Library button motion (#608, 98719pear)",
        "New windows keep the sidebar choice (#644, Angga G. Pratama)",
      ],
      fixed: [
        "Extension popup crashes (#626, #631, #634, #653) and popup placement (#634, kcussiefil)",
        "Chromium’s Mode after a restart (#630), full-screen ⌘W (#636, Andy Chong), Little Window raise (#607, Rafael Polanco)",
        "Downloads list reach (#575, Daniel McDonald), Ask on Page refusals (#584, Aakef Khan), Fandango at Home (#588)",
      ],
    },
  },
  {
    version: "0.1.51",
    date: "2026-11-19",
    title: "Arc’s Create a Space",
    lede: "New Space opens Arc’s Create a Space page right in the sidebar, Duplicate is in every menu Arc has it, and a Little Window finds on its page with ⌘F. Eight pull requests from six contributors are in this one.",
    summary:
      "0.1.51 brings Arc’s Create a Space page into the sidebar, with a swipe past the last space that brings out Arc’s “+”. A favorite and a split can be duplicated, and the tab, favorite and split menus match Arc row for row. A Little Window finds on its page with ⌘F and keeps its links, ⌘Y opens your History, Azure DevOps joins the live folders, and ⇧⌘T brings back a closed pinned tab where it was. Slack’s sign-in opens Slack again, a pinch resizes Picture in Picture on a real trackpad, and imported extensions the Web Store refuses stop downloading at every launch. Thank you, Devi Prasad Tripathy, Moritz Frölich, Nate Vick, Sam, Dhiren Sacher and Quinn Battersby, for pull requests; and ckalantz, Andy Chong, Anoninz, Rafael Polanco, Leon, kcussiefil, Steven Yang, Boris Smiyan and Olegario for the reports.",
    highlights: [
      {
        title: "Arc’s Create a Space",
        body: "New Space opens Arc’s Create a Space page in place of the space’s tabs: name, icon, profile, theme and search engine, with Arc’s creation animation. A swipe past the last space brings out Arc’s “+”, and a full ring opens it. Thank you, Devi Prasad Tripathy, for the pull requests (#576, #564).",
        media: {
          src: "/releases/0.1.51/create-a-space.mp4",
          poster: "/releases/0.1.51/create-a-space.jpg",
          alt: "In the Studio space, the pointer clicks the + at the bottom of the sidebar and picks New Space; Arc’s Create a Space page replaces the space’s tabs, “Garden” is typed as the name, and Create Space flies the new space’s card into the dock and opens the empty Garden space",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Duplicate, and Arc’s menus row for row",
        body: "A favorite’s and a split’s right-click menus have Duplicate where Arc has it: a favorite’s copy is a Today tab, and every copy stays in the background. The tab, favorite and split menus now match Arc 1.173 row for row, and a split gets Share Split View… and Change Icon…. Thank you, ckalantz, for #600.",
        media: {
          src: "/releases/0.1.51/duplicate.mp4",
          poster: "/releases/0.1.51/duplicate.jpg",
          alt: "The Wikipedia favorite is right-clicked; its menu reads Copy Link, Share, Change Icon…, Tile Color, Rename…, Mute, Edit Pinned Page, Open in Split View, Duplicate and Remove Favorite, and Duplicate adds a Wikipedia tab to Today under New Tab while the page stays in front",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Find in a Little Window",
        body: "⌘F in a Little Window or a Peek opens a find bar of its own and searches that page; ⌘G steps through the matches. Links that open a new tab now stay in the Little Window, too. Thank you, Rafael Polanco and Leon, for #577 and #599.",
        media: {
          src: "/releases/0.1.51/little-window-find.mp4",
          poster: "/releases/0.1.51/little-window-find.jpg",
          alt: "A Little Window with Wikipedia’s Copenhagen article sits over a Cra window; ⌘F opens a find bar at its top right, “harbour” is typed and highlighted in the article with 1/23 in the bar, and ⌘G steps to the next match in the Early history section",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "⌘Y (Archive ▸ View History) opens the History page of the space’s profile, as in Arc (#590, Andy Chong).",
          "Settings ▸ General ▸ Tabs and Favorites ▸ Reopen tabs from this Space only keeps ⇧⌘T in the space you’re in (#601, Anoninz).",
          "Azure DevOps live folders: your pull requests and the ones waiting for your review (#542, Moritz Frölich).",
          "⇧⌘T brings back a pinned tab you closed, at the page it was on, as in Arc (#566, Dhiren Sacher).",
          "A swipe brings the Library in from a hidden sidebar (#565, Devi Prasad Tripathy).",
          "A video in a tab opened behind the page waits until you show the tab (#552, Quinn Battersby).",
          "A site search you just saved takes Tab in a command bar that’s already open, and keeps its site’s colour under any keyword (#562, Sam).",
          "An extension’s popup opened from its own code works, so 1Password’s inline menu opens.",
          "A page’s full screen and pointer lock say how to leave, as in Arc, and under a page’s keyboard lock a second Esc leaves full screen.",
          "Pages can ask for a payment, and a hung page offers to wait or leave.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Slack’s sign-in opens the Slack app again: a page’s own redirect to an app asks once per page load (#560, Nate Vick).",
          "A pinch on a real trackpad resizes Picture in Picture (#573, kcussiefil).",
          "An imported extension the Web Store refuses is no longer downloaded at every launch, and a Web Store install no longer shows on the Dock icon (#491, Boris Smiyan, Olegario).",
          "GitHub live folders show the SSO key while other pull requests still load (#521, Rafael Polanco).",
          "An extension’s blank window stays usable (#578, Steven Yang).",
          "Picture in Picture no longer counts the Dock as covering Cra’s window (#533, Boris Smiyan).",
          "Dropping a tab on a pane of a full split replaces it again, instead of losing a pane.",
          "Cancel in Clear Browsing Data no longer quits Cra.",
          "Still on Chrome 158: Chrome 159 needs its own engine round, which comes after this release.",
        ],
      },
    ],
    changes: {
      added: [
        "Arc’s Create a Space page and the “+” swipe (#576, #564, Devi Prasad Tripathy)",
        "Duplicate on favorites and splits; Share Split View… and Change Icon… (#600, ckalantz)",
        "Find in a Little Window or Peek (#577, Rafael Polanco)",
        "Azure DevOps live folders (#542, Moritz Frölich)",
        "Reopen tabs from this Space only (#601, Anoninz)",
      ],
      changed: [
        "⌘Y opens History (#590, Andy Chong)",
        "⇧⌘T restores closed pinned tabs (#566, Dhiren Sacher)",
        "Little Window keeps its links (#599, Leon)",
        "Background tabs’ videos wait (#552, Quinn Battersby)",
        "Library swipe from a hidden sidebar (#565, Devi Prasad Tripathy)",
        "Site search colours and Tab (#562, Sam)",
      ],
      fixed: [
        "Slack sign-in (#560, Nate Vick), PiP pinch (#573, kcussiefil), Web Store downloads at launch (#491, Boris Smiyan, Olegario)",
        "GitHub SSO key (#521), extension blank windows (#578, Steven Yang), PiP and the Dock (#533)",
        "Split drop on a full split, Clear Browsing Data crash",
      ],
    },
  },
  {
    version: "0.1.50",
    date: "2026-11-19",
    title: "Uploads work again",
    lede: "0.1.49 broke every file picker, so upload buttons did nothing, and a page’s Print button seemed dead. 0.1.50 brings them back, and a split shows as one card in the tab switcher, as in Arc.",
    summary:
      "0.1.50 fixes what 0.1.49 broke: file pickers open again (X’s media button, attach buttons, every upload), and a page’s Print button opens its preview again. Cra now also counts its users with a random ID, and nothing else. A split is one card in the tab switcher, the command bar keeps what you typed when you switch apps, and a drag on the sidebar’s empty space moves the window, all as in Arc. Thank you, Davide Conte, for a pull request; and Alvin, kcussiefil, Shubo Li, Rafael Polanco and Abhishek Kanani for the reports.",
    // no clip: an urgent fix release (uploads, Print); the tab switcher’s split card (#554) can get its clip later
    highlights: [
      {
        title: "Uploads work again",
        lead: true,
        body: "Since 0.1.49 no page could open a file picker: Chrome sizes it from a window Cra keeps out of sight, and 0.1.49 made that window one point tall so screenshot apps would stop capturing it. Cra now gives Chrome the page you see instead, so upload buttons work again, X’s media button included (#571). The same window made a page’s own Print button open a preview three points tall; it opens over the page again (#574).",
      },
      {
        title: "Counting users",
        body: "Once a day Cra sends crabrowser.app a random ID made on your Mac, with its version and whether it’s Apple silicon or Intel, so we know how many people use Cra. Nothing else, and it’s never tied to the usage stats. The privacy page says exactly what it holds.",
      },
      {
        title: "Also new",
        items: [
          "A split is one card in the tab switcher, its panes side by side, as in Arc (#554, Abhishek Kanani).",
          "A drag on the sidebar’s empty space moves the window, as in Arc (#547, Shubo Li).",
          "The command bar stays open with what you typed when you switch to another app and back (#551, Rafael Polanco).",
          "In a split, a page’s dialogs, like an alert or a sign-in prompt, sit over the pane that asked instead of the middle of the window (#574).",
          "Text ending in an all-digit label, like “iphone 17”, is a search, not an address (#546, Davide Conte).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "A tab kept in sight under a closed folder stays when you pick another tab, as in Arc (#557, Alvin).",
          "The sidebar’s scroller no longer blinks at each flick, and a folder preview lights only the row under the pointer (#544, kcussiefil).",
          "The loading bar stays at the top of the page in full screen with the sidebar hidden and edge to edge (#548, kcussiefil).",
          "The floating sidebar’s shadow sits right under it, with no halo of page colour in full screen (#550, kcussiefil).",
          "The page menu no longer offers “Open in reading mode”, which Arc doesn’t have and Cra couldn’t open (#563, Alvin).",
          "Two crashes: an extension’s copy reloading during its Web Store install, and the Alerts helper when macOS launched it on its own.",
          "Still on Chrome 158: Chrome 159 came out as this fix was ready, and Cra moves to it in the next release.",
        ],
      },
    ],
    changes: {
      added: [
        "A daily count of Cra installs, with a random ID",
        "A split is one card in the tab switcher (#554, Abhishek Kanani)",
        "Drag the sidebar’s empty space to move the window (#547, Shubo Li)",
      ],
      changed: [
        "The command bar stays open across app switches (#551, Rafael Polanco)",
        "Text ending in an all-digit label is a search (#546, Davide Conte)",
        "A page’s dialogs sit over its pane in a split (#574)",
        "No “Open in reading mode” in the page menu (#563, Alvin)",
      ],
      fixed: [
        "File pickers and upload buttons (#571)",
        "A page’s Print button (#574)",
        "Folder tab kept in sight (#557, Alvin), sidebar scroller blink (#544), loading bar in full screen (#548), floating sidebar halo (#550, kcussiefil)",
        "Two engine crashes (Web Store install, Alerts helper)",
      ],
    },
  },
  {
    version: "0.1.49",
    date: "2026-11-18",
    title: "Your own block lists",
    lede: "Add your own block lists on top of Cra’s. Background tabs can open right below the tab they came from, an empty window keeps its sidebar out, as in Arc, and Yab and Ardia come over in the import.",
    summary:
      "0.1.49 lets you add your own block lists on top of Cra’s, from an address or a file, in Settings ▸ Privacy. Links you open in the background can land right below the tab they came from, a middle click in a split can add a pane, and a split can hold up to eight, all as Links settings, off by default. A window with no tab selected keeps its sidebar out, as in Arc, a Picture in Picture window resizes with a pinch, ⌘N in full screen opens the new window in full screen, and Yab and Ardia now show in the import. Screenshot apps like iShot capture Cra again, Chrome’s own controls no longer show under Picture in Picture’s, a Peek closes with Escape on Gmail, and GitHub and Jira live folders read right. Thank you, Jelena Jansson and Devi Prasad Tripathy, for pull requests; and Alvin, kcussiefil, TFConsult90, Rafael Polanco, Haoyang Wu, Falchion, Boris Smiyan, Jaindu Charindith, Lexatarg, Optrex-ActiMist, Dhiren Sacher and Joyce for the reports.",
    sponsors: [
      { login: "saivan", name: "theChosenOne" },
      { login: "nobig-deals", name: "nobig.deals" },
      { login: "guilebarbosa", name: "Guilherme Barbosa" },
      { login: "kevh-c", name: "Kevin Healy-Clarke" },
    ],
    highlights: [
      {
        title: "Your own block lists",
        body: "Settings ▸ Privacy ▸ Block lists ▸ Add List… takes a list’s address or a file: hosts files, domain lists and Adblock Plus domain rules. Cra keeps a copy, fetches it again at most once a day, and shows how many domains it blocks and what it can’t use. It works with Cra’s own list, under Block ads and trackers, and on the iPhone too. Not in Arc. Thank you, Alvin, for #507.",
        media: {
          src: "/releases/0.1.49/block-lists.png",
          alt: "Settings ▸ Privacy over a Cra window: under Block ads and trackers, Block lists has an Add List… button and two added lists, StevenBlack/hosts with 76,104 domains and oisd big with 229,542 domains, each updated seconds ago",
          width: 1520,
          height: 967,
        },
      },
      {
        title: "Background tabs below the current one",
        body: "Turn on Settings ▸ Links ▸ New tabs ▸ Open background tabs below the current tab, and a link you ⌘-click or middle-click opens right below the tab it came from, in click order, inside its folder. Off by default. With the sidebar hidden, every tab opened behind the page now says “New Tab Created”, as in Arc. Thank you, kcussiefil, for #532 and #543.",
        media: {
          src: "/releases/0.1.49/background-tabs-below.mp4",
          poster: "/releases/0.1.49/background-tabs-below.jpg",
          alt: "In the Personal space, Denmark, Zealand and Øresund Bridge are ⌘-clicked in the Copenhagen article on Wikipedia, and each opens in the sidebar right below Copenhagen, in click order, above Yr",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "An empty window keeps its sidebar",
        body: "With the sidebar hidden and no tab selected, the sidebar comes out floating and stays until you open a tab, as in Arc. Thank you, Jelena Jansson, for the pull request (#529), and Optrex-ActiMist and Dhiren Sacher for #483 and #525.",
        media: {
          src: "/releases/0.1.49/empty-window-sidebar.mp4",
          poster: "/releases/0.1.49/empty-window-sidebar.jpg",
          alt: "In the Weekend space with the sidebar hidden, the Faroe Islands tab is closed; the sidebar slides out over the empty window and stays while the pointer moves around the window, then the pointer comes to rest on the pinned Hiking tab",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Settings ▸ Links ▸ Split View: middle-click a link in a split to add a pane, and let a split hold up to eight panes. Both off by default, so Arc’s four stays (#498, TFConsult90).",
          "Pinch a Picture in Picture window to resize it, as in Arc (#534, kcussiefil).",
          "⌘N, ⇧⌘N or Open Link in New Window from a window in full screen opens the new one in full screen, on a Space of its own (#528, Jaindu Charindith).",
          "Yab and Ardia in the import, with their spaces, pinned tabs, folders, favorites and sign-ins.",
          "Easels: Arc 1.173.1’s capture menu with a Send To… field, tool keys in the easel toolbar, and captures that always arrive (#530, Devi Prasad Tripathy).",
          "With Full Keyboard Access, Tab reaches the toolbar’s buttons, and a hidden toolbar comes out for the one with the focus.",
          "An agent’s cursor scrolls a page smoothly to what it’s about to click.",
          "A GitHub folder that wants single sign-on shows Arc’s key (#521, Rafael Polanco).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Screenshot apps that pick a window, like iShot on macOS 27, capture Cra instead of a blank window (#346, #539, Haoyang Wu).",
          "Chrome’s own Picture in Picture controls no longer show under Cra’s (#535, Falchion and kcussiefil; #460, Boris Smiyan).",
          "A window on a second display keeps its video when you click another app (#533, Boris Smiyan).",
          "A Peek closes with Escape on pages that keep every Escape, like Gmail, with Arc’s Esc pill (#520, Rafael Polanco).",
          "The GitHub folder leaves out merged and closed pull requests (#523, Rafael Polanco).",
          "Jira folders work on Jira Cloud (#524, Rafael Polanco).",
          "The floating sidebar stays out while its Site Control Center or an extension’s popup is open, and the popup hangs from it (#531, kcussiefil).",
          "Another space’s tab no longer shows its name by the pointer over the page (#527, Lexatarg).",
          "A video in full screen in a Little Window or a Peek has no toolbar over it (#540, Joyce).",
          "A crash when macOS opened Cra’s notification helper on its own.",
          "Settings ▸ Max no longer says an Apple silicon Mac needs Apple silicon where Apple doesn’t offer its model to apps (#538, Haoyang Wu).",
        ],
      },
    ],
    changes: {
      added: [
        "Your own block lists (#507, Alvin)",
        "Open background tabs below the current tab (#532, kcussiefil)",
        "“New Tab Created” for every background tab while the sidebar is hidden (#543, kcussiefil)",
        "Split View: middle-click adds a pane, up to eight panes (#498, TFConsult90)",
        "Pinch to resize Picture in Picture (#534, kcussiefil)",
        "Yab and Ardia import",
        "Easels capture menu and tool keys (#530, Devi Prasad Tripathy)",
        "Tab into the toolbar’s buttons with Full Keyboard Access",
      ],
      changed: [
        "An empty window keeps its sidebar out (#529, Jelena Jansson; #483, #525)",
        "New windows from full screen open in full screen (#528, Jaindu Charindith)",
        "SSO key on GitHub folders (#521, Rafael Polanco)",
      ],
      fixed: [
        "Blank screenshots in iShot (#346, #539, Haoyang Wu)",
        "Chrome’s PiP controls under Cra’s (#535, #460)",
        "Auto Picture in Picture on a second display (#533, Boris Smiyan)",
        "Peek and Escape on Gmail (#520), merged PRs in GitHub folders (#523), Jira Cloud folders (#524)",
        "Floating sidebar popups (#531), tab names over the page (#527), toolbar over full-screen video (#540)",
        "Notification helper crash",
      ],
    },
  },
  {
    version: "0.1.48",
    date: "2026-11-17",
    title: "Agents you can see",
    lede: "When an agent works in Cra you can watch it: its face on the tab, its cursor on the page and a pill that says what it’s doing, with Take Over. A tab held at the sidebar’s edge changes space, as in Arc.",
    summary:
      "0.1.48 lets you see an agent at work: an agent using Cra over MCP shows its face on the tab’s row, its cursor glides to what it clicks on the tab you’re looking at, and a pill at the bottom of the page says what it’s doing, with Take Over (⌘.). A tab held at the sidebar’s edge while you drag it changes space, as in Arc, a right-click on ↻ shows the reload menu, and a swipe over a Little Window’s address bar goes back or forward. Cra lets go of Secure Input when another app is in front, extensions can’t bring Cra forward, and old downloads no longer come back as new at every launch. Thank you, Davide Conte, for pull requests; and Lee Crawfurd, Ben Samuels-Kalow, Quinn Battersby, Fred Blaise, Kaiyo, kcussiefil and TFConsult90 for the reports.",
    highlights: [
      {
        title: "Agents you can see",
        body: "When an agent like Claude Code works in Cra over MCP, the tab’s row in the sidebar shows its face. On the tab you’re looking at, its cursor glides to what it’s about to click, so a page never changes without you seeing why, and a pill at the bottom of the page says what it’s doing. Take Over, or ⌘., ends its session. Not in Arc.",
        media: {
          src: "/releases/0.1.48/agent-at-work.mp4",
          poster: "/releases/0.1.48/agent-at-work.jpg",
          alt: "On crabrowser.app an agent’s cursor glides to Features and clicks it while a dark pill at the bottom reads “Claude Code is clicking Features” with Take Over; it scrolls the feature wall, then clicks What’s New",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Change space mid-drag",
        body: "Hold a dragged tab at the sidebar’s right edge and the next space slides in, as in Arc; the left edge goes back. Let go in that space’s list and the tab moves there. Thank you, Lee Crawfurd, for #499.",
        media: {
          src: "/releases/0.1.48/sidebar-edge-drag.mp4",
          poster: "/releases/0.1.48/sidebar-edge-drag.jpg",
          alt: "Are.na is dragged from the Studio space to the sidebar’s right edge; the Personal space slides in and the tab is dropped at the end of its list",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The reload menu on a right-click",
        body: "Right-click ↻ (or ⌃-click it) for Refresh, Force Refresh, Clear Cookies or Cache and Refresh, View Source and Developer Tools, the menu Developer Mode’s ⌄ opens. Not in Arc. Thank you, Davide Conte, for the pull request (#517).",
        media: {
          src: "/releases/0.1.48/reload-menu.png",
          alt: "The menu under the toolbar’s ↻ on crabrowser.app: Refresh the Page (checked), Force Refresh the Page, Clear Cookies and Refresh, Clear Cache and Refresh, View Source and Developer Tools with their shortcuts",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "A two-finger swipe over a Little Window’s address bar goes back or forward, as over its page; on the window’s first page it closes it (#495, Ben Samuels-Kalow).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Cra lets go of Secure Input whenever another app is in front, so other apps’ global shortcuts (Hammerspoon, Raycast, a terminal’s hotkey) keep working after you type a password in Cra (#511, Quinn Battersby).",
          "An extension can no longer bring Cra in front of the app you’re using (#503, Fred Blaise).",
          "Old downloads whose file was moved or deleted no longer come back as “Download finished” at every launch (#519, Kaiyo).",
          "A Picture in Picture window swiped past the screen’s edge stops there, and the pointer always shows again (#516, kcussiefil).",
          "A tab dropped on a split that already has four panes no longer adds a fifth (#498, TFConsult90).",
          "Text typed past a site’s row in the command bar, like “example.com,”, is searched unless it’s an address (#512 and the fix in #513, Davide Conte).",
          "“Downloads in progress” over the updater window takes clicks again, and hangs from a window wide enough for it.",
          "A tooltip shown while a Save panel was open could quit Cra; a window with a sheet open shows no tips.",
          "Back reaches a Little Window while Cra isn’t the active app.",
        ],
      },
    ],
    changes: {
      added: [
        "An agent’s face, cursor and Take Over pill while it works in Cra",
        "Hold a dragged tab at the sidebar’s edge to change space (#499, Lee Crawfurd)",
        "Right-click ↻ for the reload menu (#517, Davide Conte)",
        "Swipe over a Little Window’s address bar (#495, Ben Samuels-Kalow)",
      ],
      changed: [
        "Extensions can’t bring Cra in front of other apps (#503, Fred Blaise)",
        "Command bar searches text typed past a go-to row (#512, #513, Davide Conte)",
      ],
      fixed: [
        "Secure Input held while another app is in front (#511, Quinn Battersby)",
        "Old downloads shown as new at launch (#519, Kaiyo)",
        "PiP lost past the screen’s edge, pointer hidden (#516, kcussiefil)",
        "A fifth pane in a full split (#498, TFConsult90)",
        "Updater’s Downloads in progress question, a tooltip crash with a sheet open, Back in an inactive Little Window",
      ],
    },
  },
  {
    version: "0.1.47",
    date: "2026-11-17",
    title: "Arc’s Boosts and Zap",
    lede: "Boosts work the way Arc’s do, down to the colour wheel and Zap’s slider. A Peek can hide its toolbar, Back closes a Little Window on its first page, and space colours keep their own tone.",
    summary:
      "0.1.47 makes Boosts work the way Arc’s do: Code takes typing, the colour wheel is Arc’s, the Site Control Center starts a new Boost, and Zap all related elements is a slider that steps from one element to every one like it. A Peek can hide its toolbar until you need it, Back closes a Little Window on its first page, the Spaces menu lists your Spaces, space colours keep their own tone, and Developer Tools dock in the card again. Sync merges what both Macs changed, extensions can be removed again, and a stuck download no longer covers the sidebar’s buttons. Thank you, Jelena Jansson, Peter Nielsen, Davide Conte, Luiz Gustavo Nogara and Leon, for pull requests; and sugarbun, ItsGreenFire, Vamshi Krishna Bhoganadham, Ben Samuels-Kalow, RaygekFox, Monsieur-patate, franvz9, Boris Smiyan and barish for the reports, and everyone who sent crash reports.",
    highlights: [
      {
        title: "Boosts like Arc’s",
        body: "The Site Control Center has Arc’s New Boost button and a Boosts section, the colour wheel is Arc’s (hue around it, strength out from the middle, the small handle following), typing in Code reaches your CSS and JavaScript, and the font card’s “Aa”s sit centred. Thank you, sugarbun, for #478.",
        media: {
          src: "/releases/0.1.47/boosts.mp4",
          poster: "/releases/0.1.47/boosts.jpg",
          alt: "From the sidebar’s Site Control Center the pointer clicks New Boost; the Boost editor opens beside crabrowser.app, and dragging the colour wheel’s handle re-tints the page green, purple, olive and teal",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Zap all related elements, as a slider",
        body: "Click a part of a page in Zap and move across Zap all related elements: as in Arc, it steps from that one element to more and more like it, each match lit and counted, and a click zaps that group. Thank you, sugarbun (#478).",
        media: {
          src: "/releases/0.1.47/zap-slider.mp4",
          poster: "/releases/0.1.47/zap-slider.jpg",
          alt: "On Wikipedia’s Typography article a paragraph is clicked in Zap; the pointer slides across the orange Zap all related elements bar, lighting more paragraphs, and a click zaps them",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A Peek without its toolbar",
        body: "Settings ▸ Links ▸ Hide the Peek toolbar until you need it: the Peek’s page fills the card, and resting the pointer at its top brings the toolbar in over the page. Not in Arc. Thank you, Vamshi Krishna Bhoganadham, for #493.",
        media: {
          src: "/releases/0.1.47/peek-toolbar.mp4",
          poster: "/releases/0.1.47/peek-toolbar.jpg",
          alt: "A Peek of crabrowser.app’s feature wall fills its card with no toolbar; the pointer rests at the card’s top edge and the toolbar slides in over the page, then goes when the pointer moves down",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Back closes a Little Window",
        body: "On a Little Window’s first page, Back or a two-finger swipe back closes the window, as in Arc; pages you went on to come first. Thank you, Ben Samuels-Kalow, for #495. A Little Window opened from another app now stays in front of the browser window (#500, thank you, Davide Conte, for the fix in #501), and Raycast, Rectangle and Magnet can move and resize it.",
        media: {
          src: "/releases/0.1.47/little-window-back.mp4",
          poster: "/releases/0.1.47/little-window-back.jpg",
          alt: "A Little Window on crabrowser.app’s roadmap; the pointer clicks Features, Back returns to the roadmap, and Back again closes the Little Window",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The Spaces menu lists your Spaces",
        body: "The Spaces menu shows exactly your Spaces, in sidebar order, each with its icon and name, ✓ on the one you’re in and ⌃1–⌃9 on the first nine, as Arc’s does. Thank you, Jelena Jansson, for #471 and the pull request (#481).",
        media: {
          src: "/releases/0.1.47/spaces-menu.png",
          alt: "The menu bar’s Spaces menu open over Cra: New Space, Edit Space, Change Profile and Delete Space, Next and Previous Space, then Studio (checked), Personal, Weekend and Reading with their emoji and ⌃1 to ⌃4, and Manage Spaces",
          width: 1440,
          height: 916,
        },
      },
      {
        title: "Space colours keep their tone",
        body: "A space’s colour now gives tones the way Arc’s does, by changing only how light it is: a muted sage stays sage in ⌘T, menus, tooltips and folder icons instead of turning a loud green, and Ask on Page’s ⌘F card asks in the space’s own colour. Thank you, ItsGreenFire, for #490.",
        media: {
          src: "/releases/0.1.47/space-palette.png",
          alt: "The command bar open with “typo” in a space coloured muted sage; the selected row is a soft grey-green, the same tone as the sidebar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Developer Tools dock in the card",
        body: "On Chrome’s engine, Developer Tools dock in the page’s card again, as they did before it, with their close button, their dock menu (right, bottom, left or a window of their own) and ⌥⌘I from inside them.",
        media: {
          src: "/releases/0.1.47/devtools-docked.mp4",
          poster: "/releases/0.1.47/devtools-docked.jpg",
          alt: "Developer Tools open docked on the right of crabrowser.app inside the card, move to the bottom, then close",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Import shows every browser",
        body: "The import step lists every browser Cra reads, with its logo: the ones with something to bring over first, the rest dimmed with “Not on this Mac” or “Nothing to import”.",
        media: {
          src: "/releases/0.1.47/import-browsers.png",
          alt: "Cra’s import window: Arc and Safari to pick, then Chrome dimmed with Nothing to import, and Brave and Edge dimmed with Not on this Mac",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Sync merges what both Macs changed: a tab you closed on one stays closed, and a folder’s tabs come together (#474, Peter Nielsen).",
          "A synced sidebar no longer puts the other Mac’s address over the page you have open (#479, Peter Nielsen).",
          "⌘W with the command bar open closes the bar, not the tab behind it, as in Arc (#497, RaygekFox).",
          "⌘1–9 count a split as one sidebar item, as in Arc.",
          "Quit, Hide and Minimize work on a page that swallows every key (#485, Leon).",
          "Minimize in Picture in Picture gives a muted video a card in the sidebar player (#475, Peter Nielsen).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Renaming a tab: typed keys reach the name field again, also in the sidebar that slides out (#424, Monsieur-patate).",
          "Extensions: Remove works again and removes the extension’s data too, and extensions follow the macOS language (#484, franvz9).",
          "Remove in chrome://extensions removes an extension imported from another browser for good.",
          "A download stuck before its file name no longer keeps the download bin over the sidebar’s buttons (#491, Boris Smiyan and barish).",
          "Web Store installs of imported extensions and Chrome’s own background fetches no longer show up as stuck downloads (#491; #496, Luiz Gustavo Nogara).",
          "A window stays under the pointer when you drag it to another display (#477, Peter Nielsen).",
          "Crashes: a page’s location or camera button after macOS refused that access, Google sign-in dialogs (FedCM), and the performance recorder.",
        ],
      },
    ],
    changes: {
      added: [
        "Peek toolbar that hides until you need it (#493, Vamshi Krishna Bhoganadham)",
        "New Boost and a Boosts section in the Site Control Center (#478, sugarbun)",
        "Import lists every browser Cra reads",
      ],
      changed: [
        "Boosts: Arc’s colour wheel, Code takes typing (#478, sugarbun)",
        "Zap all related elements is Arc’s slider (#478, sugarbun)",
        "Spaces menu lists your Spaces with icons (#471, #481, Jelena Jansson)",
        "Space colours follow Arc’s palette rule (#490, ItsGreenFire)",
        "Back closes a Little Window on its first page (#495, Ben Samuels-Kalow)",
        "⌘W closes the command bar (#497, RaygekFox); ⌘1–9 count a split once",
        "Sync merges both Macs’ changes (#474, #479, Peter Nielsen)",
        "Quit, Hide and Minimize before the page (#485, Leon)",
      ],
      fixed: [
        "Tab rename keys (#424, Monsieur-patate)",
        "Extension Remove and language (#484, franvz9)",
        "Stuck downloads over the sidebar (#491, Boris Smiyan, barish; #496, Luiz Gustavo Nogara)",
        "Little Window behind the browser window (#500, #501, Davide Conte) and with window managers",
        "Developer Tools docking on Chrome’s engine",
        "Window drag to another display (#477, Peter Nielsen)",
        "Crashes with location and camera buttons, FedCM and the performance recorder",
      ],
    },
  },
  {
    version: "0.1.46",
    date: "2026-11-17",
    title: "Stable or New",
    lede: "The crash most of you hit on 0.1.45 is gone, and so are Chrome’s own bars in full screen. Pick Stable or New for updates, put the sidebar on the right, and ⌃⌥Tab through every space’s tabs.",
    summary:
      "0.1.46 fixes the crash most of you sent from 0.1.45, when you switched to a space on another profile, and keeps Chrome’s own tab strip and address bar out of sight in full screen. Right-click menus, Developer Tools and links opened in a new tab work again on Chrome’s engine. Updates now come in two channels: New gets each version the day it comes out, Stable gets one once it has held up, and Stable is 0.1.43 for now. The sidebar can sit on the right, ⌃⌥Tab switches between the recent tabs of every space, a Little Window can hide its toolbar until you need it, and the command bar can take the site’s colour when you Tab into a site search. Thank you, Artik, Igor Uvarov, Boris Smiyan, Abhishek Kanani, Vamshi Krishna Bhoganadham, Balajitechlabs, PKRH, Márk Bartalos, Markkojak, snecserc, Jackson, moe-halabia, kolchanov, stevearends, Dom Bavetta and Xavi, for the reports, and everyone who sent crash reports.",
    sponsors: [
      { login: "saivan", name: "theChosenOne" },
      { login: "komatsushima", name: "Ko Matsushima" },
    ],
    highlights: [
      {
        title: "Chrome’s engine, fixed up",
        lead: true,
        body: "What 0.1.44 and 0.1.45 broke, found through your reports and the crash reports you sent:",
        items: [
          "Cra no longer quits a minute after you switch to a space on another profile, the crash most of you sent from 0.1.45 (#476, Artik and Abhishek Kanani).",
          "In full screen, Chrome’s own tab strip and address bar no longer show over the page when you switch spaces (#472, Igor Uvarov; #486, Boris Smiyan).",
          "Right-click menus on pages are back (#466, kolchanov).",
          "Developer Tools draw in their panel again instead of a blank one (#468, Dom Bavetta).",
          "A link that opens in a new tab (Google Sheets’ links, ⇧⌘-click) shows its page instead of a blank tab (#469, Xavi).",
          "Two more crashes from your reports: at launch after a session that had a tab group, and when a page opened while Chrome closed one of its hidden windows.",
          "A site’s own Picture in Picture window (Google Meet’s) keeps only the site’s controls, not Cra’s on top (#460, Boris Smiyan).",
          "About Chromium no longer says checking for updates failed; Cra updates itself (#450, Balajitechlabs).",
        ],
      },
      {
        title: "Stable or New",
        body: "Settings ▸ Advanced ▸ Update channel. New gets each version of Cra the day it comes out; Stable gets a version once it has held up on New. Stable is 0.1.43 for now, the last version before Chrome’s engine, and a Mac on 0.1.43 or older stays there. Cra never installs an older version by itself, so if you switch to Stable it shows a download of Stable to go back now. Thank you, Artik, for asking (#476).",
        // no clip: a menu in Settings, and a dev build can't show its download line
      },
      {
        title: "The sidebar on the right",
        body: "Settings ▸ General ▸ Sidebar on the right puts the sidebar, its traffic lights and its resize edge on the window’s right, the whole layout in a mirror. Not in Arc. Thank you, moe-halabia, for #464.",
        media: {
          src: "/releases/0.1.46/sidebar-right.mp4",
          poster: "/releases/0.1.46/sidebar-right.jpg",
          alt: "With the sidebar on the window’s right, the pointer clicks Roadmap and then Are.na in it, and the space dock at its foot switches to the Personal space",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌃⌥Tab: every space’s tabs",
        body: "⌃Tab switches between the recent tabs of the space you’re in, as in Arc. ⌃⌥Tab does the same across every space, each card marked with its space, and picking one takes you there. Not in Arc. Thank you, stevearends, for #467.",
        media: {
          src: "/releases/0.1.46/ctrl-alt-tab.mp4",
          poster: "/releases/0.1.46/ctrl-alt-tab.jpg",
          alt: "⌃⌥Tab opens the tab switcher with cards from the Studio, Weekend and Personal spaces, each with its space’s name; letting go on Features goes to the Personal space",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A Little Window without its toolbar",
        body: "Settings ▸ Links ▸ Hide the Little Window toolbar until you need it: the page takes the whole window, and resting the pointer at its top brings the toolbar back. Thank you, Vamshi Krishna Bhoganadham, for #435.",
        media: {
          src: "/releases/0.1.46/little-toolbar.mp4",
          poster: "/releases/0.1.46/little-toolbar.jpg",
          alt: "A Little Window shows crabrowser.app’s roadmap with no toolbar; the pointer rests at its top edge and the toolbar slides in, then goes again when the pointer moves down",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The command bar in the site’s colour",
        body: "Settings ▸ Advanced ▸ Fill the command bar with the site’s color: Tab into a site search, YouTube or GitHub, and the bar takes that site’s colour until you leave it. Off by default; Arc’s look stays. Thank you, Abhishek Kanani, for #457.",
        media: {
          src: "/releases/0.1.46/site-color.mp4",
          poster: "/releases/0.1.46/site-color.jpg",
          alt: "In the command bar, “youtube” then Tab turns the bar YouTube’s dark red with a YouTube pill, and “lofi jazz” is typed into the red search",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Also new",
        items: [
          "Pause All Media, in the command bar and AppleScript, pauses what plays in every window, space and profile (#438, Vamshi Krishna Bhoganadham).",
          "Settings ▸ General ▸ Always keep these sites active, as in Arc and Chrome: tab sleeping leaves those sites alone (#458, Vamshi Krishna Bhoganadham).",
          "Hold ⌥ in Capture to take the element right under the pointer, not the whole card around it (#451, Balajitechlabs).",
          "Click the version in Settings ▸ Advanced to copy it for a bug report (#461, Boris Smiyan).",
          "Picture in Picture shows Minimize at every window size (#462, Boris Smiyan).",
          "A double click on the sidebar’s empty space opens the New Tab bar, as in Arc (#446, Abhishek Kanani).",
          "Cra shows up in System Settings’ Default web browser menu (#452, Markkojak).",
          "Up to 32 agents can use Cra at once, and Stop on an agent’s pill ends only that agent (#459, Jackson).",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Picture in Picture’s hover controls stay inside its rounded corners (#463, PKRH).",
          "The traffic lights keep macOS’s spacing; on Sequoia they sat too far apart (#445, PKRH).",
          "Back works with the sidebar hidden on macOS 27.2.1 (#449, Márk Bartalos).",
          "The theme pad keeps a dark colour dark, and one-colour spaces on Light use Arc’s light sidebar (#455, snecserc).",
          "Ask on Page answers a summary or a list in short points, without quotes (#417, Abhishek Kanani).",
          "Cra no longer quits at launch after you deleted a profile, when an extension is installed twice, or while importing big favicons from Zen.",
        ],
      },
    ],
    changes: {
      added: [
        "Update channels: Stable and New (#476, Artik)",
        "Sidebar on the right (#464, moe-halabia)",
        "⌃⌥Tab across every space (#467, stevearends)",
        "Little Window toolbar that hides until you need it (#435, Vamshi Krishna Bhoganadham)",
        "Command bar in the site’s colour on Tab (#457, Abhishek Kanani)",
        "Pause All Media (#438) and Always keep these sites active (#458, Vamshi Krishna Bhoganadham)",
        "⌥ in Capture takes the element under the pointer (#451, Balajitechlabs)",
        "Click the version to copy it (#461, Boris Smiyan)",
      ],
      changed: [
        "Picture in Picture Minimize at every size (#462, Boris Smiyan)",
        "Double click on the sidebar opens the New Tab bar (#446, Abhishek Kanani)",
        "Up to 32 agent connections; Stop ends one agent (#459, Jackson)",
        "One-colour spaces on Light use Arc’s light sidebar (#455, snecserc)",
      ],
      fixed: [
        "Crash after switching to a space on another profile (#476, Artik)",
        "Chrome’s tab strip and address bar in full screen (#472, Igor Uvarov; #486, Boris Smiyan)",
        "Page right-click menus (#466, kolchanov), Developer Tools (#468, Dom Bavetta), new tabs from links (#469, Xavi)",
        "Document Picture in Picture controls (#460, Boris Smiyan) and About Chromium’s update line (#450, Balajitechlabs)",
        "Picture in Picture corners and traffic-light spacing (#463, #445, PKRH)",
        "Back with the sidebar hidden on macOS 27.2.1 (#449, Márk Bartalos)",
        "Theme pad dark colours (#455, snecserc)",
        "Crashes at launch after deleting a profile, with an extension installed twice, and importing from Zen",
      ],
    },
  },
  {
    version: "0.1.45",
    date: "2026-11-16",
    title: "Steadier on Chrome’s engine",
    lede: "Fixes for the first release on Chrome’s own engine: tabs opened in the background draw again, and the two crashes most of you sent are gone. Plus Arc’s Minimize for Picture in Picture, a find bar that stays with its tab, and Peek asking before it hangs up a call.",
    summary:
      "0.1.45 fixes what 0.1.44, the first release on Chrome’s engine, broke: a tab whose page loaded in the background (a ⌘-click, a restored tab) stayed black when you switched to it, and Cra could quit while an Outlook or Calendar preview landed on a sign-in page, or when an extension’s Web Store install finished after its tab closed. Ad frames are blocked again, and a tab you aren’t looking at that grows past 8 GB is put to sleep, with Cra’s log naming what ran away. Picture in Picture gets Arc’s Minimize, the find bar goes with its tab, a Peek on a call asks before it closes, and Ask on Page, 5-Second Previews, Tidy Tabs, Tidy Tab Titles and Tidy Downloads now use Arc’s own instructions. Thank you, Varun, ProTimmy and Devi Prasad Tripathy, for pull requests; and Abhishek Kanani, Ali Sardarian, Kkkrxs, Steph, Boris Smiyan and Anvith Reddy Nagulapally for the reports, and everyone who sent crash reports and diagnostics.",
    highlights: [
      {
        title: "Background tabs draw again",
        body: "On 0.1.44 a tab whose page loaded while you were elsewhere (a link opened in a background tab, a tab restored at launch) stayed black, or looked frozen, when you switched to it: Chrome makes such a page with its view hidden and waits for its own window to show it, which Cra’s pages never use. Cra shows it now. Thanks to everyone who wrote in about Instagram, Reddit, X and LinkedIn going black, and for the diagnostics that pointed straight at it.",
        // no clip: a fix, the tab simply shows its page
      },
      {
        title: "Picture in Picture: Arc’s Minimize",
        body: "The floating player has Arc’s Minimize beside Close: the video goes back to the page and keeps playing, and the sidebar player’s card returns; Close still pauses. The sidebar player’s Picture in Picture button draws Arc’s own glyph. Thank you, Anvith Reddy Nagulapally, for #434.",
        media: {
          src: "/releases/0.1.45/pip-minimize.mp4",
          poster: "/releases/0.1.45/pip-minimize.jpg",
          alt: "A looping video plays in Picture in Picture over the window; the pointer brings up its controls and clicks Minimize beside Close, and the video goes back into its page, still playing",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The find bar goes with its tab",
        body: "Switch tabs with ⌘F open and the find bar goes; come back and it’s there again with what you typed, as in Arc. Thank you, ProTimmy, for the pull request (#454).",
        media: {
          src: "/releases/0.1.45/find-bar-tab.mp4",
          poster: "/releases/0.1.45/find-bar-tab.jpg",
          alt: "On crabrowser.app, ⌘F finds “arc” and highlights it; clicking the Roadmap tab hides the find bar, and clicking back shows it again with “arc” still in it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Peek asks before it hangs up",
        body: "While a Peek’s page uses the camera or microphone, the first close (Close, ⌘W or a click outside) turns Close into Arc’s red Confirm pill, and the next one closes. Thank you, Abhishek Kanani, for #425.",
        // no clip: Victor 16 Nov — the pill grows right as in Arc and the 1100 pt clip window cuts it
      },
      {
        title: "Arc’s own instructions for Max",
        body: "Ask on Page answers in typed parts and quotes only text that is on the page, selecting the whole quote; Return asks once Find has found nothing, as Arc’s Find-to-Ask does. 5-Second Previews can focus on a one-word question and add a summary, Tidy Tabs groups by Arc’s rules, Tidy Tab Titles picks the name that fits the row, and Tidy Downloads keeps the file’s extension and numbers clashes like Arc. All on your Mac’s Apple Intelligence. Thank you, Varun, for #440–#444.",
        media: {
          src: "/releases/0.1.45/ask-on-page.mp4",
          poster: "/releases/0.1.45/ask-on-page.jpg",
          alt: "On Wikipedia’s Helvetica article, “who designed it?” typed in ⌘F finds nothing, so Return asks: the answer quotes the article on Max Miedinger and Eduard Hoffmann, with Find on Page under the quote",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Fixes",
        items: [
          "Cra no longer quits when an Outlook or Calendar preview lands on a sign-in page.",
          "Cra no longer quits when an imported extension’s Web Store install ends after its tab closed.",
          "Block Ads & Trackers stops ad frames again; 0.1.44 let them through.",
          "If a tab you aren’t looking at grows past 8 GB, Cra puts it to sleep and says so in Settings ▸ Performance; Cra’s log now names any process that runs away and the pages it hosts.",
          "Tab sleep no longer counts a slept tab as a page crash (“Aw, Snap!”) in the performance report.",
          "Manage Extensions and Chrome’s Settings pages, opened from an incognito window, open in a normal window instead of quitting Cra (#412, yrshkd).",
          "One ⌘Q asks “Quit Cra?” once, and windows quit in full screen open in full screen again (#426, Ali Sardarian).",
          "With ⌘L open in one window, typing in another window stays there (#429, Steph).",
          "A Little Window closes back to the app it was opened over, and Settings opens over a full-screen window on its Space (#430, #431, Boris Smiyan).",
          "AppleScript: make new window opens a window, incognito with {incognito:true}, and tabs of window lists every space’s tabs, as Raycast’s Arc extension expects (#427, #428, Kkkrxs).",
          "Notifications show Cra’s icon, not Chromium’s.",
          "Import offers a browser macOS keeps from Cra, and asks for Full Disk Access to read it.",
          "A + in a search reaches the search engine (“C++”), and Copy as Image keeps big pictures in bounds (#447, Varun).",
        ],
      },
    ],
    changes: {
      added: [
        "Picture in Picture Minimize, as in Arc (#434, Anvith Reddy Nagulapally)",
        "Peek’s Confirm pill while a call is on (#425, Abhishek Kanani)",
        "Import asks for Full Disk Access for a browser macOS keeps from Cra",
      ],
      changed: [
        "The find bar goes with its tab (#454, ProTimmy)",
        "Ask on Page, 5-Second Previews, Tidy Tabs, Tidy Tab Titles and Tidy Downloads use Arc’s instructions (#440–#444, Varun)",
        "A hidden tab past 8 GB sleeps; Cra’s log names runaway processes",
        "Engine 158.0.8127.37-14",
      ],
      fixed: [
        "Tabs loaded in the background stayed black",
        "Quit when a preview landed on a sign-in page",
        "Quit when a Web Store install ended after its tab closed",
        "Ad frames not blocked on 0.1.44",
        "⌘Q asked twice; full screen not restored after relaunch (#426, Ali Sardarian)",
        "Keys stayed with the window whose ⌘L bar was open (#429, Steph)",
        "Little Window and Settings took you to another window or Space (#430, #431, Boris Smiyan)",
        "AppleScript make new window and tabs of window (#427, #428, Kkkrxs)",
        "Notifications showed Chromium’s icon",
        "+ dropped from searches (#447, Varun)",
      ],
    },
  },
  {
    version: "0.1.44",
    // no clip: the UI changes since 0.1.43 carry the same interface onto Chrome's engine (info bars, side panels,
    // Little Windows, window accessibility) and the theme grain's memory and sharpness; nothing looks different.
    date: "2026-11-16",
    title: "Faster and lighter",
    lede: "A week of work on speed and memory, and Cra now runs on Chrome’s own engine. Measured on the same Mac, Cra launches faster and uses less memory at one tab than Helium or Arc, and a third less memory than Cra a week ago.",
    summary:
      "A week of work on speed and memory, and Cra now runs on Chromium 158, Chrome’s own engine at the version Chrome ships, in place of CEF. On the same Mac, Cra launches in 834 ms, 32% faster than Helium and 3× faster than Arc, and holds one tab in 199 MB, 47% less than Helium and 25% less than Arc. Against Cra 0.1.41 it uses 36% less memory at one tab and 42% less at ten, wakes the processor 84% less often while idle, and paints a new tab 38% sooner. Spaces, tabs, cookies, saved passwords, passkeys and extensions carry over, and the update relaunches Cra on the new engine. Thank you, Abhishek Kanani and Vamshi Krishna Bhoganadham, for the reports.",
    highlights: [
      {
        title: "Lighter than Helium and Arc",
        lead: true,
        benchmarks: "rivals",
        body: "Cra against Helium and Arc on the same MacBook Pro, each measured from outside the browser in the same way, the median of five runs:",
        items: [
          "Cold launch in 834 ms: 32% faster than Helium, 3× faster than Arc.",
          "One tab in 199 MB: 47% less memory than Helium, 25% less than Arc.",
          "Ten tabs in 582 MB: 21% less than Helium, level with Arc.",
          "Back to one tab after twenty in 239 MB: 42% less than Helium, 25% less than Arc.",
          "Idle with one tab, Cra wakes the processor 5.6 times a second, the fewest of the three: Helium 8.8, Arc 8.6.",
          "A new tab paints in 96 ms: 35% faster than Arc.",
          "Helium is still ahead at switching tabs (18 ms to Cra’s 32) and on Speedometer, and Arc at twenty tabs’ memory. Every number, and how to run the bench on your own Mac, is on crabrowser.app/benchmarks.",
        ],
      },
      {
        title: "A third lighter than a week ago",
        lead: true,
        benchmarks: "since",
        body: "The same bench on the same Mac, against Cra 0.1.41, the last release before the work on speed:",
        items: [
          "36% less memory with one tab, 42% less with ten, 33% less with twenty, and 39% less after closing nineteen of twenty.",
          "While idle, Cra wakes the processor 84% less often with one tab and 71% less often with twenty, and uses about half the CPU.",
          "A new tab paints 38% sooner and a tab switch shows 24% sooner.",
          "The theme’s grain no longer keeps a window-sized image in memory: about 40 MB less on a Retina display.",
        ],
      },
      {
        title: "Chrome’s own engine",
        lead: true,
        body: "Cra leaves CEF for Chrome’s own framework, at the version Chrome stable ships: Chromium 158. Chrome’s security fixes reach Cra the way they reach Chrome, without waiting for CEF, and a daily check opens a public issue when Chrome is ahead. Google Safe Browsing now warns about phishing and malware pages, as in Chrome. Everything you had stays: spaces, tabs, cookies, saved passwords, passkeys and extensions.",
      },
      {
        title: "Fixes",
        items: [
          "A tab dragged onto the page’s far edge splits on that side, not where the drop region first opened (#419, Abhishek Kanani).",
          "The sidebar player follows the page’s own media session, so a chat’s notification sounds don’t make a card (#411, Vamshi Krishna Bhoganadham).",
          "Instant Links open a Google result’s own page, not Google’s “verifying your request” page first.",
          "Ask on Page never shows an answer that only repeats the page; Cra asks again.",
          "The theme’s grain stays sharp on a Retina screen when Cra was started with another monitor as the main screen.",
        ],
      },
    ],
    changes: {
      added: ["Google Safe Browsing warns about phishing and malware pages"],
      changed: [
        "Cra runs on Chromium 158, Chrome’s own framework, in place of CEF",
        "36% less memory at one tab and 84% fewer idle wakeups than 0.1.41",
        "Cold launch in 834 ms, one tab in 199 MB",
      ],
      fixed: [
        "A tab dropped on the page’s far edge splits on that side (#419, Abhishek Kanani)",
        "The sidebar player follows the page’s media session (#411, Vamshi Krishna Bhoganadham)",
        "Instant Links skip Google’s check page",
        "Ask on Page asks again when an answer repeats the page",
        "The theme’s grain stays sharp on Retina when Cra started on a 1x monitor",
      ],
    },
  },
  {
    version: "0.1.43",
    date: "2026-11-13",
    title: "Instant Links and Arc’s drag and drop",
    lede: "Shift-Return in ⌘T opens the top results for a search, planned on your Mac’s own Apple Intelligence. Links and tabs drop where Arc lets them: a link into the sidebar, a tab onto the page for a split. And Cra got quicker: new tabs, tab switches and every page’s memory.",
    summary:
      "Shift-Return in ⌘T opens the top results for a search with Arc Max’s Instant Links, planned on the Mac’s own Apple Intelligence; only the searches go to the search engine. A link dragged from a page or another app into the sidebar opens as a tab where you let go, a sidebar tab dragged onto the page makes a split, and right-click on Back or Forward lists the tab’s history, all as in Arc. The find bar hangs under the auto-hiding toolbar, Ask on Page follow-ups answer the new question, and a URL typed in ⌘T follows your Air Traffic Control routes. New tabs open ~34 ms sooner, a sidebar tab switches on the press, and each page process is ~14 MB smaller. Thank you, Kris Tartari, Devi Prasad Tripathy, Grigoriy and Hritish Mahajan, for pull requests; and Abhishek Kanani, zombopanda, Eric Krawczyk, yrshkd, Vamshi Krishna Bhoganadham, Markkojak, David Bismut, chenchangzhong and Dom Bavetta for the reports.",
    highlights: [
      {
        title: "Instant Links",
        body: "Type a search in ⌘T and press Shift-Return instead of Return: Cra plans the search on the Mac’s Apple Intelligence, reads the results in a hidden page and opens the top ones as tabs at the top of Today, as a split, or as a folder in Pinned, as Arc Max does. Off by default in Settings ▸ Max, offered only while Apple Intelligence is on; only the searches leave the Mac, to the search engine. Thank you, Kris Tartari, for #407 and the pull request (#409).",
        media: {
          src: "/releases/0.1.43/instant-links.mp4",
          poster: "/releases/0.1.43/instant-links.jpg",
          alt: "“top 3 typography museums” is typed in the command bar and sent with Shift-Return: “Searching the web for you…” appears at the top of Today, then the top results open there as tabs, the first one shown",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Drop a link into the sidebar",
        body: "Drag a link from a page or another app onto a space’s tabs and it opens there as a tab, behind the page you’re on: between tabs, in Pinned, at the top of an open folder, or into a closed folder’s middle, with Arc’s ring and line showing where it lands. On a tab’s middle nothing happens, as in Arc. Thank you, Hritish Mahajan, for #419 and the insertion line (#422).",
        media: {
          src: "/releases/0.1.43/drop-link.mp4",
          poster: "/releases/0.1.43/drop-link.jpg",
          alt: "The Features link is dragged from crabrowser.app onto the sidebar; Arc’s ring and line mark the spot between Hacker News and Are.na, and the link opens there as a new tab while the page stays in front",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Drag a tab onto the page for a split",
        body: "Drag a sidebar tab over the page and Arc’s drop region opens where it will land, beside or below the page, while the page makes room. In a split, a pane’s sides add a pane and its middle replaces that pane. A page’s link dragged near a pane’s edge splits too. Thank you, Abhishek Kanani, for asking in #419.",
        media: {
          src: "/releases/0.1.43/split-drop.mp4",
          poster: "/releases/0.1.43/split-drop.jpg",
          alt: "The Are.na tab is dragged from the sidebar onto the page; a drop region opens and the page makes room, and on letting go Are.na lands in a split with the page above it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Back and Forward history",
        body: "Right-click ← or →, or hold the press, and Arc’s menu lists the tab’s pages that way, nearest first; pick one to go straight to it. On the toolbar and in the sidebar, split panes included. Thank you, Hritish Mahajan, for #416.",
        media: {
          src: "/releases/0.1.43/back-forward-menu.mp4",
          poster: "/releases/0.1.43/back-forward-menu.jpg",
          alt: "Right-clicking Back on the Roadmap page lists the tab’s history, Features then Cra’s home page; picking Features goes straight there",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Find under the auto-hiding toolbar",
        body: "With Hide the toolbar until you need it on, the find bar and Ask on Page’s card hang under the toolbar while it’s out and slide with it, and the pointer on the find bar keeps the toolbar out. Thank you, Devi Prasad Tripathy, for the pull request (#418).",
        media: {
          src: "/releases/0.1.43/find-bar-autohide.mp4",
          poster: "/releases/0.1.43/find-bar-autohide.jpg",
          alt: "With the toolbar hidden until needed, the find bar sits at the page’s top corner; the pointer reaches the top, the toolbar slides out and the find bar moves down under it, then back up when the toolbar hides",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Ask on Page, better follow-ups",
        body: "A follow-up gets its own answer, not the last one again, and quotes the page; a quote the page doesn’t hold says so. Long answers stream smoothly, and the question reads on the dark card in a light space too. Thank you, Abhishek Kanani, for #408 and #417.",
        media: {
          src: "/releases/0.1.43/ask-dark-card.mp4",
          poster: "/releases/0.1.43/ask-dark-card.jpg",
          alt: "Ask on Page in a light space on a dark Mac: the question “what is kerning?” reads clearly on the dark card, and the answer quotes the Wikipedia article",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Quicker",
        lead: true,
        items: [
          "New tabs, links opened in a tab and restored tabs open ~34 ms sooner: Cra makes a page ahead of time.",
          "A sidebar tab switches on the press, as Arc’s does, not on the release: about 90 ms sooner.",
          "Each page process is ~14 MB smaller: 20 tabs went from about 1.1 GB to about 830 MB.",
          "Hidden tabs’ frames go 2 seconds after a switch, not once a minute, and fifty tabs opened at once no longer hold the window for two seconds.",
          "Space switches are smoother, and Google services Cra never offers (optimization hints, AI history search, Gemini, Lens) are off, 11 MB less.",
        ],
      },
      {
        title: "More from your reports",
        items: [
          "A URL typed in ⌘T follows an Air Traffic Control route to its space, as in Arc (#421, zombopanda).",
          "Password managers offer the logins of the page you’re on, not the one before (#414, Grigoriy).",
          "Clear in Today keeps the tab on screen and tabs playing sound (#406, Eric Krawczyk).",
          "A notification ding or a Web Audio sound alone no longer leaves a card in the sidebar player (#411, Vamshi Krishna Bhoganadham).",
          "An incognito space’s menu leaves out Set Profile, Export and other rows that did nothing there (#413, yrshkd).",
          "Arc spaces with a glyph from Arc’s Icon tab keep it on import, not 🗂️.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "A ⌃, ⌥ or F-key App Shortcut works while a page has the keyboard (#253, Markkojak).",
          "A space’s emoji draws itself, so macOS 27 can’t cut its bottom off (#399, David Bismut).",
          "Docked pages and DevTools keep square corners on macOS 27, without white notches (#400, chenchangzhong and Dom Bavetta).",
        ],
      },
    ],
    changes: {
      added: [
        "Instant Links: Shift-Return in ⌘T opens the top results, on the Mac’s Apple Intelligence (#407, #409, Kris Tartari)",
        "A link dragged into the sidebar opens as a tab where it is let go (#419, Hritish Mahajan)",
        "A sidebar tab dragged onto the page makes a split (#419, Abhishek Kanani)",
        "Right-click Back or Forward lists the tab’s history (#416, Hritish Mahajan)",
      ],
      changed: [
        "The find bar hangs under the auto-hiding toolbar (#418, Devi Prasad Tripathy)",
        "A URL typed in ⌘T follows Air Traffic Control routes (#421, zombopanda)",
        "Clear in Today keeps the selected tab and tabs playing sound (#406, Eric Krawczyk)",
        "A sidebar tab switches on the press",
        "New tabs open from a page made ahead",
        "Page processes ~14 MB smaller; hidden tabs’ frames go 2 s after a switch",
        "Google services Cra never offers are off",
        "Incognito space menu without profile and export rows (#413, yrshkd)",
      ],
      fixed: [
        "Ask on Page follow-ups repeated the previous answer (#417, Abhishek Kanani)",
        "Ask on Page’s question was unreadable on the dark card (#408, Abhishek Kanani)",
        "Password managers offered the previous page’s logins (#414, Grigoriy)",
        "Notification sounds made sidebar player cards (#411, Vamshi Krishna Bhoganadham)",
        "⌃, ⌥ and F-key App Shortcuts did nothing while a page had the keyboard (#253, Markkojak)",
        "A space’s emoji lost its bottom row on macOS 27 (#399, David Bismut)",
        "White notches at docked page and DevTools corners on macOS 27 (#400, chenchangzhong, Dom Bavetta)",
        "Arc spaces with an Icon-tab glyph imported as 🗂️",
      ],
    },
  },
  {
    version: "0.1.42",
    date: "2026-11-12",
    sponsors: [{ login: "idStar", name: "Sohail Ahmed" }],
    title: "Ask on Page and Arc’s own colours",
    lede: "⌘F can answer a question about the page, on your Mac’s own Apple Intelligence. Themes keep the colour you picked, as Arc’s do, Previews show your recent Linear, Notion and Figma pages, and background tabs go easier on the battery.",
    summary:
      "⌘F can answer a question about the page with Arc Max’s Ask on Page, run on the Mac’s own Apple Intelligence, so nothing leaves the Mac. Themes keep the colour you picked, as Arc’s do: no more purple cast on dark themes, black stays black. Previews show your recent pages on Linear, Notion, Figma and Confluence, and Outlook Mail, Outlook Calendar and Notion Calendar complete Arc’s Previews sheet. Each shortcut can let Cra or the website go first, each profile picks the app for New Google Doc-style commands, a space can wear a picture as its icon, the toolbar can hide until you need it, and a favorite’s menu can mute it. Background tabs past the five you used last now pause, which saves battery, and a chat or mail tab holding a live connection is never paused. Also: Picture in Picture grows to the whole display, ⌘S works with a Peek open, window managers like Moves move all of Cra’s window, and window switchers list one window per page. Thank you, Sohail Ahmed, Devi Prasad Tripathy, Peter Nielsen and ProTimmy, for pull requests; and Kris Tartari, Abhishek Kanani, adhiboud, David Bismut, Ben Samuels-Kalow, chenchangzhong, rabbit-roger and Fred Blaise for the reports.",
    highlights: [
      {
        title: "Ask on Page",
        body: "With Settings ▸ Max ▸ Ask on Page on, ⌘F opens Arc Max’s “Find or ask…” card. Typing still finds on the page; Ask, or Return when the text isn’t on the page, asks about the page instead. The answer streams in with quotes you can jump to, and follow-ups keep the conversation. It runs on the Mac’s own Apple Intelligence, so nothing leaves the Mac, and it’s hidden while Apple Intelligence is off. Thank you, Abhishek Kanani, for #393 and the capture of Arc’s card.",
        media: {
          src: "/releases/0.1.42/ask-on-page.mp4",
          poster: "/releases/0.1.42/ask-on-page.jpg",
          alt: "On Wikipedia’s Copenhagen page, ⌘F opens the find-or-ask card; typing When did Copenhagen become the capital? and pressing Return gives the answer from the Mac’s Apple Intelligence: in the early 15th century",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Themes keep your colour",
        body: "As in Arc, a theme set to Light or Dark draws the colour you picked as it is: black stays black, navy stays navy, and white stays a light sidebar with dark text. Dark themes lose the purple cast they all had, and Auto still follows macOS. Thank you, Abhishek Kanani, for #392.",
        media: {
          src: "/releases/0.1.42/dark-themes.mp4",
          poster: "/releases/0.1.42/dark-themes.jpg",
          alt: "In the Personal space’s theme editor with Dark chosen, white keeps the sidebar a light grey and a light blue keeps it light blue: the picked colour drawn as it is, as in Arc",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Recent pages in Previews",
        body: "Rest the pointer on a Linear, Notion, Figma or Confluence favorite or pinned tab, and a card lists the pages you visited there, newest first, with a ＋ for a new one. Pinned tabs get every Previews card now, as favorites do. Outlook Mail, Outlook Calendar and Notion Calendar complete Arc’s Previews sheet, read with the page’s own sign-in. Thank you, Kris Tartari, for #376.",
        media: {
          src: "/releases/0.1.42/previews.mp4",
          poster: "/releases/0.1.42/previews.jpg",
          alt: "Hovering the Linear favorite shows a card of the Linear pages visited earlier (About, Changelog, Customers, Method) with how long ago; moving to the Notion favorite shows Arc’s empty line, Recent Notion docs appear here",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Who gets the keys",
        body: "Settings ▸ Shortcuts lets each shortcut Prefer Cra, Use Both or Prefer Websites, as Arc does. With Use Both the page gets the first press, and when it doesn’t use it Cra asks you to press again. Thank you, Kris Tartari, for #374.",
        media: {
          src: "/releases/0.1.42/shortcut-priority.mp4",
          poster: "/releases/0.1.42/shortcut-priority.jpg",
          alt: "Settings ▸ Shortcuts: Add Split View is selected and its pop-up switches from Prefer Cra to Prefer Websites, then to Use Both, with the line under it saying who gets the keys",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "New documents",
        body: "Each profile in Settings ▸ Profiles picks its New documents app (Google Doc, Notion Page, Word Doc or Confluence Page), and the command bar offers that one’s New… command, as in Arc. Thank you, Kris Tartari, for #375.",
        media: {
          src: "/releases/0.1.42/new-documents.mp4",
          poster: "/releases/0.1.42/new-documents.jpg",
          alt: "Settings ▸ Profiles: the New documents pop-up is changed from —— to Google Doc; after Settings closes, ⌘T opens the command bar and typing new goo puts New Google Doc at the top",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A picture as a space’s icon",
        body: "The space icon picker has an Image tab next to Emoji and Icon: choose or drop a PNG or SVG and it becomes the space’s icon, in the dock, the header and everywhere else, and it syncs with the space. Not in Arc. Thank you, Sohail Ahmed, for the pull request (#395).",
        media: {
          src: "/releases/0.1.42/space-image-icon.mp4",
          poster: "/releases/0.1.42/space-image-icon.jpg",
          alt: "Right-clicking the Weekend space in the dock, Change Space Icon… opens the picker on its new Image tab; after Choose Image…, a sunrise picture is the space’s icon, faded in the dock, and clicking it opens Weekend with the picture in full colour",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Hide the toolbar until you need it",
        body: "Settings ▸ Tabs ▸ Hide the toolbar until you need it, also in the toolbar’s right-click menu, gives the page the toolbar’s room: the toolbar floats in over the page when the pointer rests at the top, and goes when it leaves. Off by default, not in Arc. Thank you, Devi Prasad Tripathy, for the pull request (#405).",
        media: {
          src: "/releases/0.1.42/hide-toolbar.mp4",
          poster: "/releases/0.1.42/hide-toolbar.jpg",
          alt: "With Hide the toolbar until you need it on, the page reaches the top of the window; the pointer rests at the top edge and the toolbar floats in over the page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Mute a favorite",
        body: "A favorite’s right-click menu has Arc’s Mute and Unmute, after Rename…, and a muted tab now stays quiet on its next page and after a relaunch. Thank you, adhiboud, for #387.",
        media: {
          src: "/releases/0.1.42/mute-favorite.mp4",
          poster: "/releases/0.1.42/mute-favorite.jpg",
          alt: "Right-clicking the Notion favorite shows Mute after Rename…; after it is clicked, the next right-click shows Unmute",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Hide the sidebar with a Peek open",
        body: "⌘S and View ▸ Hide Sidebar work while a Peek is open, and the Peek follows the sidebar as it slides. Thank you, rabbit-roger, for #402.",
        media: {
          src: "/releases/0.1.42/peek-sidebar.mp4",
          poster: "/releases/0.1.42/peek-sidebar.jpg",
          alt: "With a Peek of crabrowser.app/features open over the window, ⌘S hides the sidebar and the Peek widens with the window; ⌘S again brings the sidebar back and the Peek follows",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Easier on the battery",
        lead: true,
        items: [
          "Background tabs past the five you used last pause, waking for 5 seconds a minute, unless they play sound, are in a call, may notify you or hold a live connection: background wakeups drop by about a fifth at 20 tabs.",
          "A chat or mail tab holding a live connection is never paused. Before, Cra’s 30-minute pause cut its connection.",
          "About 75 MB less graphics memory at 20 tabs: five hidden tabs keep their last frame, not ten. Closed tabs give their memory back sooner.",
          "From the next update on, the downloaded update warms up before it installs, so its first launch takes about half a second instead of three and a half.",
        ],
      },
      {
        title: "More from your reports",
        items: [
          "Picture in Picture grows up to the whole display, and let go across two displays it slides onto the one it’s mostly on (#388, Peter Nielsen).",
          "A tab opened in the background is next on ⌃Tab, as in Arc (#394, ProTimmy).",
          "A mouse’s back and forward buttons over the sidebar turn its pages as a swipe does, bringing the Library in before the first space (#233, Fred Blaise; #398, ProTimmy).",
          "Import offers Chrome and Firefox from their data on the Mac, even once the browser is deleted.",
          "Cra’s agent tools can upload a file through a site’s upload button or drop zone, as on Reddit.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Window managers like Moves move all of Cra’s window, not the page or the sidebar alone (#391, Ben Samuels-Kalow).",
          "Window switchers like DockDoor and AltTab list one window per page, without blank extra windows (#401, chenchangzhong).",
          "A space’s emoji keeps its bottom row on macOS 27 (#399, David Bismut).",
          "A muted tab no longer plays sound on its next page or after a relaunch (#387, adhiboud).",
        ],
      },
    ],
    changes: {
      added: [
        "Ask on Page: ⌘F answers questions about the page on the Mac’s Apple Intelligence (#393, Abhishek Kanani)",
        "Previews: recent pages on Linear, Notion, Figma and Confluence; Outlook Mail, Outlook Calendar and Notion Calendar (#376, Kris Tartari)",
        "Shortcuts: Prefer Cra, Use Both or Prefer Websites per shortcut (#374, Kris Tartari)",
        "Profiles: a New documents app and the command bar’s New… command (#375, Kris Tartari)",
        "A PNG or SVG as a space’s icon (#395, Sohail Ahmed)",
        "Hide the toolbar until you need it (#405, Devi Prasad Tripathy)",
        "Mute / Unmute in a favorite’s menu (#387, adhiboud)",
      ],
      changed: [
        "Light and Dark themes keep the picked colour, without the purple cast (#392, Abhishek Kanani)",
        "Background tabs past the five used last pause, except those with a live connection",
        "Five hidden tabs keep their last frame instead of ten",
        "Picture in Picture resizes up to the whole display (#388, Peter Nielsen)",
        "Pinned tabs get every Previews card",
        "A background-opened tab is next on ⌃Tab (#394, ProTimmy)",
        "Mouse back and forward over the sidebar turn its pages (#398, ProTimmy)",
        "Import lists Chrome and Firefox without the app installed",
        "Updates warm up before they install (from the next update on)",
      ],
      fixed: [
        "A paused background tab lost its WebSocket connection",
        "Moves dragged the page or sidebar off Cra’s window (#391, Ben Samuels-Kalow)",
        "Window switchers listed blank extra windows (#401, chenchangzhong)",
        "⌘S did nothing while a Peek was open (#402, rabbit-roger)",
        "A space’s emoji lost its bottom row on macOS 27 (#399, David Bismut)",
        "A muted tab played sound on its next page or after a relaunch (#387, adhiboud)",
      ],
    },
  },
  {
    version: "0.1.41",
    date: "2026-11-12",
    title: "Arc’s Settings, Zap and Easels",
    lede: "Settings is Arc’s window now, Zap asks first and keeps a shelf of what you zapped, and Easels have Arc’s colours, menus and live captures. Folders and picked tabs share as a link anyone can open.",
    summary:
      "Settings is Arc’s window now, with Arc’s tabs in a toolbar and a member card. Zap asks before it hides anything and keeps a shelf of what you zapped under the page, and Easels gain Arc’s colours, menus, undo, link cards and live captures. A folder or a few picked tabs share as a link anyone can open, blocked pop-ups get a button in the toolbar, permission requests ask in Arc’s small card instead of a sheet over the window, and Picture in Picture has Arc’s scrubber and goes back to its tab on a double click. Peeks grow out of the link you clicked, their buttons rise under the pointer, and a Peek from a favorite badges its tile. Also: Switch to Light or Dark Mode turns the whole browser, the copy link turns into a checkmark, Expand Current Split, sidebar rows that push in under a press, Share Boost… links, and fixes for sync, swipe back, ⌘T in a Peek and the command bar. Thank you, Kris Tartari, Peter Nielsen and ProTimmy, for pull requests; and Abhishek Kanani, Boris Smiyan, Rory, Craig Harman and yrshkd for the reports.",
    highlights: [
      {
        title: "Arc’s Settings window",
        body: "Settings is Arc 1.172’s window now: 684 × 650 pt, with Arc’s tabs in a toolbar in Arc’s order, opening on the first tab every time. That tab carries your first name, as Arc’s Account tab does, with a member card, sync and Share Cra with a Friend. Max has Arc’s Turn On All, Shortcuts finds a shortcut by its keys, and Advanced and Links gain the rows Arc had and Cra didn’t: Show full URL, More Settings…, Reset Translated-site Prompts and ⌥⌘-click opens a Little Window (off by default, since ⌘⌥-click opens Split View). ⌘W closes Settings, not the tab behind it. Thank you, Kris Tartari, for measuring Arc’s window and the pull request (#372, #373), and ProTimmy for ⌘W (#364).",
        media: {
          src: "/releases/0.1.41/settings.mp4",
          poster: "/releases/0.1.41/settings.jpg",
          alt: "Settings opens over the browser window on the first tab, named Victor, with a member card and sync; the pointer then clicks through General, Profiles, Max, Links and Advanced in the toolbar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Zap asks first",
        body: "Zap works as in Arc 1.172.2: a click asks whether to zap this element or all related ones, and each zap becomes a cell on a shelf under the page. Point at a cell to see what it hid, click it to bring it back.",
        media: {
          src: "/releases/0.1.41/zap.mp4",
          poster: "/releases/0.1.41/zap.jpg",
          alt: "In the Boost editor’s Zap mode the pointer clicks the site’s menu, a popover offers Zap this or Zap all related elements, and the menu goes; the headline is zapped too, then the pointer on the shelf under the page dims it and reads Restore",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Easels like Arc’s",
        body: "Shapes come in Arc’s eleven colours with its colour picker, a click with the rectangle or ellipse tool places one, and Arc’s menus, alignment guides, undo and redo are in. A pasted or dropped address becomes Arc’s link card, and a capture can show the live website, updated every second.",
        media: {
          src: "/releases/0.1.41/easel.mp4",
          poster: "/releases/0.1.41/easel.jpg",
          alt: "In a new Easel the rectangle tool places a green square and the colour picker above it turns it blue; the ellipse tool places a circle that turns yellow, then a crabrowser.app link card lands on the canvas",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Share a folder as a link",
        body: "Share Folder… on a sidebar folder copies a crabrowser.app link anyone can open, in any browser, with every tab in it; Arc’s “Send this Folder to anyone” warning asks first. Thank you, Abhishek Kanani, for #357.",
        media: {
          src: "/releases/0.1.41/share-folder.mp4",
          poster: "/releases/0.1.41/share-folder.jpg",
          alt: "A right-click on the Launch folder, Share Folder…, and Arc’s Send this Folder to anyone sheet; Return copies the link and a Copied Folder URL toast shows",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Share picked tabs",
        body: "Pick a few tabs with ⌘ or ⇧ and right-click: the menu is Arc’s current one, with Copy Links, Share N Items…, Move to and New Folder with N Items. Thank you, Abhishek Kanani, for #356.",
        media: {
          src: "/releases/0.1.41/picked-tabs.mp4",
          poster: "/releases/0.1.41/picked-tabs.jpg",
          alt: "Are.na is selected and Roadmap ⌘-clicked; a right-click shows Arc’s menu for two tabs, Share 2 Items… brings up the Send this Folder to anyone sheet, and the link is copied",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Permission requests in Arc’s card",
        body: "A site that asks for a permission (your local network, camera, microphone, notifications) asks in Arc’s small card over the page’s top left corner, and the rest of the window stays usable. Thank you, Rory, for #371.",
        media: {
          src: "/releases/0.1.41/permission.mp4",
          poster: "/releases/0.1.41/permission.jpg",
          alt: "crabrowser.app asks to control MIDI devices and Arc’s small card appears over the page’s top left corner with Not Now and Allow, while the rest of the window stays usable; Allow takes it away",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Picture in Picture: scrub and go back",
        body: "Arc’s scrubber runs along the bottom of the Picture in Picture window, and a drag seeks, slower the higher the pointer goes. A double click on the video takes you back to its tab. Thank you, Peter Nielsen, for #383 and #384.",
        media: {
          src: "/releases/0.1.41/pip.mp4",
          poster: "/releases/0.1.41/pip.jpg",
          alt: "A video pops out into Picture in Picture in the screen’s corner; the pointer drags along Arc’s scrubber at the bottom of the window and the video seeks forward and back",
          width: 1520,
          height: 950,
        },
      },
      {
        title: "Peek buttons and favorite badges",
        body: "A Peek opened from a favorite puts the page’s icon on the tile’s corner, as Arc does, and the Peek’s buttons rise under the pointer and give under a press; ⌘W and ⌘O press theirs too. Thank you, Boris Smiyan, for #381, and Abhishek Kanani for #385.",
        media: {
          src: "/releases/0.1.41/peek.mp4",
          poster: "/releases/0.1.41/peek.jpg",
          alt: "From the Wikipedia favorite, a link opens crabrowser.app/features in a Peek and the Wikipedia tile gets the page’s icon on its corner; the Peek’s buttons rise under the pointer and the close button gives under a press",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Switch to Light Mode and Dark Mode",
        body: "Typing dark mode or light mode in the command bar turns the whole browser, sidebar and all, not only its pages, as in Arc. Thank you, Abhishek Kanani, for #362.",
        media: {
          src: "/releases/0.1.41/appearance.mp4",
          poster: "/releases/0.1.41/appearance.jpg",
          alt: "Typing light mode in the command bar turns the whole browser light, sidebar and all; typing dark mode turns it dark again",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Copy the link, see the check",
        body: "A click on the link glyph in the toolbar copies the address and turns into a checkmark for a moment, as in Arc. Thank you, Abhishek Kanani, for #361.",
        media: {
          src: "/releases/0.1.41/copy-link.mp4",
          poster: "/releases/0.1.41/copy-link.jpg",
          alt: "A click on the link glyph in the toolbar copies the address, the glyph turns into a checkmark and a Copied Current URL toast shows",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Expand Current Split",
        body: "View ▸ Expand Current Split gives the focused pane the window and keeps the others at Arc’s 220 pt; drag or double-click the divider to bring them back.",
        media: {
          src: "/releases/0.1.41/split.mp4",
          poster: "/releases/0.1.41/split.jpg",
          alt: "In a split of Wikipedia and Linear, Expand Current Split gives the Wikipedia pane the window with Linear kept at 220 pt; expanding Linear swaps them",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "More from your reports",
        items: [
          "Blocked pop-ups get a button in the toolbar with Chrome’s list, Open All and Always Allow (#357, Abhishek Kanani).",
          "A Peek grows out of the link you clicked on sites built from web components, like Reddit, and shrinks back into it (#359, Abhishek Kanani).",
          "⌘-click on a Peek’s Expand can load the page in the tab the Peek came from: Settings ▸ Links ▸ Peek, off by default (#380, Boris Smiyan).",
          "Sidebar rows and Favorites tiles push in while pressed, as in Arc (#367, ProTimmy).",
          "Logi Options+’s Back and Forward gestures navigate the page under the pointer, and switch spaces over the sidebar (#369, ProTimmy).",
          "Share Boost… makes a link to a Boost’s look, and crabrowser.app/boosts has a gallery to add from with Open in Cra; Cra asks before adding one.",
          "Music notes keep floating from a muted favorite and with Reduce Motion on, as in Arc (#303).",
          "Open in <space> (⌘O) sits in the Tabs menu after Pin Tab, while a Little Window or Peek is in front, as in Arc.",
          "Install with Homebrew: brew install --cask victorkildahl/tap/cra.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "Sync no longer stops for good when two Macs write at once or a file goes missing from the folder, and a Mac turning sync on never writes over another Mac’s sidebar (#378, Craig Harman).",
          "A two-finger swipe back on a tab a link opened closes it to the tab it came from, as Back does (#370, Rory).",
          "⌘T in a Peek opens the window’s New Tab bar with your tabs, not just the Peek’s page (#379, Boris Smiyan).",
          "The command bar no longer selects the row under a pointer that hasn’t moved (#382, Boris Smiyan).",
          "A click at the top of the page that slips a few points still clicks, and the page-top drag band matches Arc’s 60 pt, under the toolbar too (#363, yrshkd).",
          "View Page Source in the page’s right-click menu opens the source, not the page (#348, Craig Harman).",
        ],
      },
    ],
    changes: {
      added: [
        "Settings in Arc’s window: tabs in a toolbar, a member card and Share Cra (#372, #377, Kris Tartari)",
        "Settings rows: Show full URL, More Settings…, Reset Translated-site Prompts, ⌥⌘-click opens a Little Window (#373, Kris Tartari)",
        "Zap’s confirm popover and shelf of zapped elements, as in Arc 1.172.2",
        "Easels: Arc’s colours and picker, menus, alignment guides, undo, link cards and live captures",
        "Share Folder… and Share N Items… copy a link anyone can open, after Arc’s warning (#356, #357, Abhishek Kanani)",
        "Blocked pop-ups button with Open All and Always Allow (#357, Abhishek Kanani)",
        "Picture in Picture: Arc’s scrubber, and a double click returns to the tab (#383, #384, Peter Nielsen)",
        "A Peek from a favorite badges its tile (#381, Boris Smiyan)",
        "⌘-click Expand opens in the tab, a Links setting, off by default (#380, Boris Smiyan)",
        "Expand Current Split",
        "Share Boost… links and Open in Cra from crabrowser.app/boosts",
        "Install with Homebrew",
      ],
      changed: [
        "Permission requests ask in Arc’s card over the page, not a sheet (#371, Rory)",
        "Switch to Light Mode / Dark Mode turn the browser too (#362, Abhishek Kanani)",
        "The copy link glyph turns into a checkmark (#361, Abhishek Kanani)",
        "Peek buttons rise under the pointer and give under a press (#385, Abhishek Kanani)",
        "Sidebar rows and Favorites tiles push in while pressed (#367, ProTimmy)",
        "Logi Options+ Back and Forward gestures navigate the page (#369, ProTimmy)",
        "Picked tabs get Arc’s current menu (#356, Abhishek Kanani)",
        "Page-top drag band is Arc’s 60 pt, under the toolbar too (#363, yrshkd)",
        "Music notes stay on muted favorites and with Reduce Motion (#303)",
        "Split panes keep Arc’s 220 pt minimum",
      ],
      fixed: [
        "Sync stalled for good on a mix of two writes or a missing file (#378, Craig Harman)",
        "Swipe back did nothing on a tab a link opened (#370, Rory)",
        "⌘T in a Peek showed only the Peek’s page (#379, Boris Smiyan)",
        "The command bar selected the row under a still pointer (#382, Boris Smiyan)",
        "Peek grew from the page’s middle on web-component sites (#359, Abhishek Kanani)",
        "A slipped click at the top of the page moved the window and never clicked (#363, yrshkd)",
        "⌘W in Settings closed the tab behind it (#364, ProTimmy)",
        "View Page Source in the right-click menu opened the page (#348, Craig Harman)",
      ],
    },
  },
  {
    version: "0.1.40",
    date: "2026-11-11",
    title: "A sidebar past the edge",
    lede: "With the sidebar hidden, throw the pointer past the window’s left edge and the sidebar comes out, as in Arc. View Source works again, DevTools dock in Little Windows, and a crash at launch is gone.",
    summary:
      "With the sidebar hidden, a pointer thrown past the window’s left edge brings the sidebar out, as in Arc, and its slide-in now swings Arc’s 4 pt without showing the page behind it. Dragging the window by the top of the page leaves clicks, text and links to the page, View Source opens the page’s source in a new tab again, and DevTools dock beside the page in Little Windows and Peeks. Cra no longer crashes at launch on a chrome://settings tab, sync keeps going after the first exchange, extension icons are sharp and their install prompt hangs over Cra’s window, a custom app icon survives a download, and opening pages on a second display leaves another app’s full screen alone. Thank you, Grigoriy and Peter Nielsen, for pull requests; and Balajitechlabs, Jelena Jansson, Craig Harman, rabbit-roger and Boris Smiyan for the reports.",
    highlights: [
      {
        title: "Throw the pointer past the edge",
        body: "With the sidebar hidden and the window clear of the screen’s edge, a pointer that overshoots the window’s left side brings the sidebar out, as in Arc, and it stays out while the pointer waits beside the window. The slide-in swings Arc’s 4 pt and no longer shows the page behind it, and a zoomed window keeps its shadow. Thank you, Balajitechlabs, for #350, and Jelena Jansson for spotting it too.",
        media: {
          src: "/releases/0.1.40/sidebar-past-edge.mp4",
          poster: "/releases/0.1.40/sidebar-past-edge.jpg",
          alt: "With the sidebar hidden, the pointer is thrown past the window’s left edge and the sidebar slides out over the page; it stays while the pointer moves into it, then slides away when the pointer goes back over the page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Drag the window by the top of the page",
        body: "With the toolbar hidden, the top of the page still moves the window, but the page gets every press at once, as in Arc: a drag over text selects it, links and the scrollbar keep their gestures, and a drag while another app is in front moves the window every time. Thank you, Grigoriy, for #335.",
        media: {
          src: "/releases/0.1.40/page-top-drag.mp4",
          poster: "/releases/0.1.40/page-top-drag.jpg",
          alt: "The pointer presses on the blue top of the crabrowser.app page and drags the whole Cra window up, left and back down",
          width: 1520,
          height: 950,
        },
      },
      {
        title: "View Source",
        body: "View ▸ Developer ▸ View Source (⌥⌘U) opens the page’s source in a new tab again, as in Arc, and the tab keeps its view-source: address across a relaunch. Thank you, Craig Harman, for #348.",
        media: {
          src: "/releases/0.1.40/view-source.mp4",
          poster: "/releases/0.1.40/view-source.jpg",
          alt: "On crabrowser.app, View Source opens a new tab, view-source:https://crabrowser.app, showing the page’s HTML",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "DevTools in Little Windows and Peeks",
        body: "Inspect and ⌥⌘I now dock DevTools beside the page in a Little Window or a Peek, as they do in a browser window, instead of leaving a speck in the corner of the screen. Thank you, rabbit-roger, for reporting it on #348.",
        media: {
          src: "/releases/0.1.40/little-devtools.mp4",
          poster: "/releases/0.1.40/little-devtools.jpg",
          alt: "In a Little Window on Wikipedia’s Typography page, a right-click and Inspect open DevTools docked beside the page inside the Little Window",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Fixes",
        items: [
          "Cra no longer crashes at launch when the selected tab is a chrome://settings page with a back and forward list (#325, Peter Nielsen).",
          "Sync keeps going by itself after the first exchange instead of asking which sidebar to keep each time a bundle arrives (#352, Peter Nielsen).",
          "Extension icons are drawn from their 2x file on Retina screens, an extension’s install prompt hangs over Cra’s window instead of under the title bar, and no stuck popup is left after installing (#349, rabbit-roger).",
          "A custom app icon stays in ⌘-Tab and the Dock after a download (#319, rabbit-roger).",
          "With Cra on a second display, opening pages no longer swipes the main display off another app’s full-screen Space (#354, Boris Smiyan).",
          "An extension window, like Bitwarden’s unlock prompt, that opens over a full-screen Cra joins its Space instead of switching to a desktop (#351, Grigoriy).",
        ],
      },
    ],
    changes: {
      added: [
        "The hidden sidebar comes out for a pointer thrown past the window’s left edge (#350, Balajitechlabs)",
        "DevTools dock beside the page in Little Windows and Peeks (#348, rabbit-roger)",
      ],
      changed: [
        "The floating sidebar rests 5 pt inside the window and swings Arc’s 4 pt (#350, Jelena Jansson)",
        "Page-top dragging leaves presses with the page and moves the window only for arrow-cursor drags, as in Arc (#335, Grigoriy)",
        "Engine build cef-156.0.27-codecs3: no post-install extension popup (#349, rabbit-roger)",
        "Live folder plugins’ helper uses its own deny-all sandbox profile, ready for the macOS 27 SDK (#353, Grigoriy)",
      ],
      fixed: [
        "Cra crashed at launch on a selected chrome://settings tab with a saved history (#325, Peter Nielsen)",
        "Sync asked which sidebar to keep for every later bundle and stopped after the first exchange (#352, Peter Nielsen)",
        "View Source did nothing (#348, Craig Harman)",
        "Inspect in a Little Window or Peek left a speck of DevTools in the screen’s corner (#348, rabbit-roger)",
        "Blurry extension icons, a clipped install prompt and a stuck post-install popup (#349, rabbit-roger)",
        "A custom app icon went back to Segments in ⌘-Tab after a download (#319, rabbit-roger)",
        "New pages swiped the main display off another app’s full-screen Space (#354, Boris Smiyan)",
        "An extension window over a full-screen Cra switched to a desktop (#351, Grigoriy)",
        "A zoomed window lost its shadow while the hidden sidebar was out (#350)",
      ],
    },
  },
  {
    version: "0.1.39",
    date: "2026-11-11",
    title: "5-Second Previews and the Little Window card",
    lede: "Hold Shift over a link and Arc Max’s 5-Second Previews tell you what’s behind it, made on your Mac. ⌥⌘N now opens Arc’s small Little Window card, and one click adds Cra to Claude Code, Codex or Cursor.",
    summary:
      "Hold Shift over a link, or rest on one on Google, X or Hacker News, and Arc Max’s 5-Second Previews show what’s behind it, written by Apple Intelligence on your Mac. ⌥⌘N opens Arc’s compact Little Window card, and Little Windows get Arc’s strip, address pill and “Open in” menu. Settings ▸ Advanced adds Cra to Claude Code, Claude Cowork, Codex, Cursor and more in one click, and Settings ▸ Privacy has a new fingerprinting protection switch. The dock’s right-click menu is the whole space menu, the Library pushes the page aside instead of squeezing it, a Picture in Picture window dropped past the edge springs into a corner, and the engine moves to Chromium 156.0.8078.96 with Chrome’s latest security fixes. Thank you, Kenzo G., for a pull request; and Kris Tartari, Sam Wyness, Prime-Apps-Dev, Sayor Debbarma, Alexandre Bonefons, Boris Smiyan, Haoyang Wu, Benoit Condaminet and rabbit-roger for the reports.",
    highlights: [
      {
        title: "5-Second Previews",
        body: "Hold Shift as the pointer reaches a link, or rest on a link on Google, X or Hacker News, and Arc Max’s card tells you what’s behind it: a picture, a line and a few points. Apple Intelligence writes it on your Mac; no AI service sees the page. Turn it on in Settings ▸ Max. Thank you, Kenzo G., for #324.",
        media: {
          src: "/releases/0.1.39/five-second-previews.mp4",
          poster: "/releases/0.1.39/five-second-previews.jpg",
          alt: "On a reading list page, Shift and the pointer on the typography link open a loading card, which fills in with a picture of old type, “Typography is the art of arranging type” and two points on its history and techniques",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The Little Window card",
        body: "⌥⌘N opens Arc’s compact card at the top right of the screen, just the command bar. Pick a page and it grows into a Little Window from that corner; Esc, ⌘W or a click elsewhere fades it away. Thank you, Kris Tartari, for #336 and #337.",
        media: {
          src: "/releases/0.1.39/little-card.mp4",
          poster: "/releases/0.1.39/little-card.jpg",
          alt: "⌥⌘N opens a small dark card with the command bar at the top right; an address is typed, Return grows the card into a Little Window showing the Serif or sans page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Little Windows look like Little Arc",
        body: "The strip is Arc’s lighter gradient, the traffic lights stay grey until the pointer is over them, and the address pill shows only the site, with Arc’s open padlock on a page that isn’t secure. Thank you, Kris Tartari, for #329 and #330.",
        media: {
          src: "/releases/0.1.39/little-strip.mp4",
          poster: "/releases/0.1.39/little-strip.jpg",
          alt: "A Little Window on notes.example: the pointer moves over the grey traffic lights, which take their colours, then along the gradient strip past the host-only address pill to Open in Studio",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The “Open in” menu, as in Arc",
        body: "The ⌄ beside Open in lists your spaces with Arc 1.172’s rows, a search field and a list that scrolls when you have many. Thank you, Kris Tartari, for #331.",
        media: {
          src: "/releases/0.1.39/open-in-menu.mp4",
          poster: "/releases/0.1.39/open-in-menu.jpg",
          alt: "A click on the ⌄ next to Open in Studio in a Little Window opens a menu with Search Spaces… and the spaces Studio, Personal, Weekend and Reading; the pointer moves down the rows",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Add Cra to your agents in one click",
        body: "Settings ▸ Advanced ▸ Agents now has a tile for Claude Code, Claude Cowork, Codex, Cursor, T3 Code and Conductor, plus VS Code, Windsurf, Gemini CLI and LM Studio under Other Agent. A click writes Cra into that agent’s MCP settings; the agent still asks before it uses Cra the first time.",
        media: {
          src: "/releases/0.1.39/agents.png",
          alt: "Settings ▸ Advanced ▸ Agents with Allow local agents to control Cra on, and Add Cra to an agent: tiles for Claude Code, Claude Cowork, Codex, Cursor, T3 Code and Conductor, Other Agent and Copy MCP Configuration",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Fingerprinting protection",
        body: "A new switch in Settings ▸ Privacy. Sites that tell browsers apart by reading back drawings, 3D graphics or sound get faint noise in what they read, different for each site and each time Cra opens, and every site sees 8 processor cores. It’s off by default, since a few sites may draw slightly differently.",
        media: {
          src: "/releases/0.1.39/fingerprinting.png",
          alt: "Settings ▸ Privacy ▸ Content blocking with Block ads and trackers, Block cookie banners and the new Fingerprinting protection switch",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "The whole space menu from the dock",
        body: "Right-click a space’s icon in the bottom bar and you get the same menu as its name above the tabs, as in Arc: icon, name, theme, profile, search engine, folders and more. Thank you, Kris Tartari, for #339.",
        media: {
          src: "/releases/0.1.39/dock-menu.mp4",
          poster: "/releases/0.1.39/dock-menu.jpg",
          alt: "A right-click on the Personal icon in the space dock opens the full space menu; the pointer moves down to Search Engine, which opens its list of engines",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Edit the address in the sidebar",
        body: "Settings ▸ Tabs ▸ “Edit the address in the sidebar” lets a click on the address at the top of the sidebar edit it right there instead of opening the command bar. ⌘L still opens the command bar. It’s off by default, as in Arc. Thank you, Prime-Apps-Dev, for #344.",
        media: {
          src: "/releases/0.1.39/address-edit.mp4",
          poster: "/releases/0.1.39/address-edit.jpg",
          alt: "A click on crabrowser.app at the top of the sidebar turns it into a text field; a new address is typed and Return loads the Reading notes page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The Library pushes the page aside",
        body: "Opening the Library no longer squeezes the page into what’s left. It keeps its width and slides past the window’s edge, as in Arc 1.172. Thank you, Kris Tartari, for #340 and the fix in #343.",
        media: {
          src: "/releases/0.1.39/library-page.mp4",
          poster: "/releases/0.1.39/library-page.jpg",
          alt: "The Library button opens Downloads and the page slides right at its full width, cut off by the window’s edge; Spaces pushes it further, and the back arrow brings the page back",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Picture in Picture finds its corner",
        body: "Drag a Picture in Picture window past the edge of the screen and let go: it springs back into the nearest corner, as in Arc, and the next one opens on screen too. Thank you, Sayor Debbarma, for #332.",
        media: {
          src: "/releases/0.1.39/pip-corner.mp4",
          poster: "/releases/0.1.39/pip-corner.jpg",
          alt: "A Picture in Picture window is dragged half past the right edge of the screen and let go; it flies back into the top right corner",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A floating sidebar inside the corners",
        body: "With the sidebar hidden, the sidebar that slides in from the edge now stays inside the window’s rounded corners on the way in and out. Thank you, Sam Wyness, for #341.",
        media: {
          src: "/releases/0.1.39/floating-corners.mp4",
          poster: "/releases/0.1.39/floating-corners.jpg",
          alt: "With the sidebar hidden, the pointer goes to the left edge and the sidebar slides out over the page with rounded corners matching the window, then slides away",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Settings say what they do",
        body: "Every setting now has a line saying what it changes, and the ones that change how Cra looks show it in a small picture.",
        media: {
          src: "/releases/0.1.39/settings-tabs.png",
          alt: "Settings ▸ Tabs: Address bar with pictures of Sidebar and Toolbar, Edit the address in the sidebar with its explanation, and New tabs at the top with a picture",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Help improve Cra, from the sidebar",
        body: "If you updated from an older Cra, a small card in the sidebar asks once whether to share anonymous usage stats; ✕ puts it away for good. Stats stay off unless you say yes, and never include the sites you visit. Stats turned on in 0.1.38 now really go out, 30 seconds after launch.",
        media: {
          src: "/releases/0.1.39/sharing-card.png",
          alt: "The sidebar with a Help improve Cra card above the space dock: Anonymous, never the sites you visit, with Share usage stats and What’s sent",
          width: 1520,
          height: 967,
        },
      },
      {
        title: "Chrome’s latest security fixes",
        body: "Cra now runs on CEF 156.0.27 with Chromium 156.0.8078.96, Chrome’s 9 Nov Extended Stable, which has 11 security fixes over the previous engine, including one already used in attacks. Thank you, Benoit Condaminet, for asking in #323.",
      },
      {
        title: "Fixes",
        items: [
          "Stay On Top, Share…, Save Page As, the captures and other menu commands act on the Little Window you’re in, not on the browser window’s tab (#333, Kris Tartari).",
          "The Automatic Picture-in-Picture switch in a site’s controls changes it for that site only (#326, Alexandre Bonefons).",
          "A double-click on a pinned tab’s icon goes back to its pinned page once and doesn’t start renaming it (#345, Boris Smiyan).",
          "Screenshot apps that pick the window under the pointer capture Cra’s window, not a blank white one (#346, Haoyang Wu).",
          "Cra sets your custom app icon again when it comes back to the Dock from the menu bar (#319, rabbit-roger).",
        ],
      },
    ],
    changes: {
      added: [
        "5-Second Previews: Arc Max’s link cards on Apple Intelligence (#324, Kenzo G.)",
        "⌥⌘N opens Arc’s Little Window card (#337, Kris Tartari)",
        "One-click setup of Cra’s MCP server in Claude Code, Claude Cowork, Codex, Cursor, T3 Code, Conductor and more",
        "Settings ▸ Privacy: fingerprinting protection, off by default; CEF cef-156.0.27-codecs2",
        "Settings ▸ Tabs: edit the address in the sidebar (#344, Prime-Apps-Dev)",
        "A sidebar card asks updated Macs once about anonymous usage stats",
      ],
      changed: [
        "Engine: CEF 156.0.27 on Chromium 156.0.8078.96, Chrome’s 9 Nov Extended Stable (#323, Benoit Condaminet)",
        "Little Windows: Arc’s gradient strip, grey traffic lights and a host-only address pill with Arc’s padlock (#329, #330, Kris Tartari)",
        "The Little Window “Open in” menu has Arc 1.172’s rows and scrolls (#331, Kris Tartari)",
        "An empty Little Window closes when it loses focus, as Arc’s card does (#336, Kris Tartari)",
        "Right-clicking a space in the dock opens the whole space menu (#339, Kris Tartari)",
        "The Library keeps the page’s width and pushes it past the window’s edge (#340, Kris Tartari)",
        "A Picture in Picture window dropped past the screen’s edge springs into the nearest corner (#332, Sayor Debbarma)",
        "Automatic Picture-in-Picture in site controls is per site (#326, Alexandre Bonefons)",
        "Every setting says what it does; settings that change the look show a picture",
      ],
      fixed: [
        "The floating sidebar showed square corners past the window’s rounded ones while sliding (#341, Sam Wyness)",
        "Menu commands in a Little Window acted on the browser window’s tab (#333, Kris Tartari)",
        "A double-click on a pinned tab’s icon started a rename (#345, Boris Smiyan)",
        "Screenshot apps captured a blank white window over pages (#346, Haoyang Wu)",
        "The custom app icon could be lost when Cra came back from the menu bar (#319, rabbit-roger)",
        "Usage stats turned on in 0.1.38 weren’t sent until Cra had run for six hours",
      ],
    },
  },
  {
    version: "0.1.38",
    date: "2026-11-10",
    sponsors: [{ login: "rabbit-roger", name: "rabbit-roger" }],
    title: "iCloud sync and agents in Cra",
    lede: "Your spaces, settings and shortcuts now sync between your Macs through iCloud, and the AI agents you already run can use Cra through its own MCP server. Pages also translate with Arc’s popover, and full screen goes edge to edge.",
    summary:
      "Your spaces, pinned tabs, settings and shortcuts now sync between your Macs through iCloud, or a folder you pick, and the AI agents you already run, like Claude Code or Cursor, can use Cra itself through a built-in MCP server you turn on. Pages in another language get Arc’s translate button and popover, and full screen with the sidebar hidden fills the screen edge to edge, with the sidebar a push of the pointer away, even over a full-screen video. Live folders take plugins with Jira as the first, a playing music favorite floats Arc’s notes, Option-click opens a link in Split View, each space can pick its own search engine, ⌘T can keep to the space you’re in, and you can now help with opt-in usage stats and crash reports. Thank you, Peter Nielsen, Daddio, Grigoriy, Nuwan Perera, Ben Breslow, Sagar Dagdu and Quinn Battersby for pull requests; and Artik, Boris Smiyan, Abhishek Kanani, johnklayton2001-arch, franvz9, Németh Gábor and adhiboud for the reports.",
    highlights: [
      {
        // no clip: the clip copy is unsigned, so its Sync card says it can’t use iCloud
        title: "Sync your Macs through iCloud",
        lead: true,
        body: "Turn on Settings ▸ General ▸ Sync with iCloud and your spaces, pinned tabs, favorites, folders, settings and shortcuts stay the same on every Mac signed in to your Apple Account. Rather not use iCloud? Pick a folder in Dropbox, OneDrive or a similar service instead. It all goes through your own iCloud or folder, never a server of Cra’s, and logins, cookies, history and extensions stay on each Mac. Thank you, Peter Nielsen, for #289.",
      },
      {
        // no clip: an off switch in Settings ▸ Advanced; the MCP row couldn’t be turned on in a clip copy
        title: "Let your AI agents use Cra (MCP)",
        lead: true,
        body: "Cra now has a built-in MCP server, so the AI agents you already run, like Claude Code, Cursor or Codex, can use your real browser: read your open tabs, open pages, click, type and fill forms, signed in where you are, instead of starting a blank headless browser. Turn it on in Settings ▸ Advanced ▸ MCP and paste Copy MCP Configuration into your agent. It’s off until you do, reachable only from your Mac, and each agent asks once before it can connect. Running scripts in pages and reading your history are separate switches. Cra itself still has no AI. Thank you, Daddio, for #193.",
      },
      {
        title: "Translate a page",
        body: "When a page isn’t in your language, the URL field says “Translation Available” and the toolbar gets Arc’s translate button. Click either for Arc’s popover: translate the page, show the original, or never translate the site. Chromium does the translating, as in Chrome. Thank you, Artik, for #310.",
        media: {
          src: "/releases/0.1.38/translate.mp4",
          poster: "/releases/0.1.38/translate.jpg",
          alt: "A French article on typography; the URL field says Translation Available, a click opens Arc’s popover asking to translate the page to English, and Translate turns the page into “Typography in everyday life” with a Translated to English badge",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Full screen, edge to edge",
        body: "With the sidebar hidden, a full-screen window now gives the whole screen to the page, square corners and no margin, as in Arc. Push the pointer to the left edge and the sidebar slides out over the page, and over a video playing full screen too. Thank you, Boris Smiyan, for #315.",
        media: {
          src: "/releases/0.1.38/fullscreen.mp4",
          poster: "/releases/0.1.38/fullscreen.jpg",
          alt: "A full-screen window with the sidebar hidden fills the whole screen with the page; the pointer goes to the left edge, the sidebar slides out over the page, and slides away when the pointer leaves",
          width: 1520,
          height: 950,
        },
      },
      {
        title: "Live folder plugins, and Jira",
        body: "Live folders now run plugins: GitHub, GitLab and a new Jira folder that fills itself with your Jira issues, using the account you’re signed in to in that space. Settings ▸ Plugins installs more from a ZIP, each limited to the sites it names. Thank you, Grigoriy, for #294.",
        media: {
          src: "/releases/0.1.38/plugins.png",
          alt: "Settings ▸ Plugins with the built-in GitHub, GitLab and Jira live folder plugins switched on, and Add Plugin… and Reload Plugins below",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Music notes",
        body: "A favorite playing music on Spotify, Apple Music, SoundCloud, YouTube Music and the like floats Arc’s little notes up out of its tile, and they stop the moment it’s paused or muted. Thank you, Nuwan Perera, for #303 and #304.",
        media: {
          src: "/releases/0.1.38/music-notes.mp4",
          poster: "/releases/0.1.38/music-notes.jpg",
          alt: "A click on a music favorite opens a live radio page; Play starts it and little music notes float up out of the favorite’s tile",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Favorites outlined in their logo’s colours",
        body: "Settings ▸ Tabs ▸ “Outline the open favorite in its logo’s colors” rings the open favorite in colours from its own icon; black-and-white logos get an ink outline. It’s off by default, which keeps Arc’s neutral rim. Thank you, Ben Breslow, for #267.",
        media: {
          src: "/releases/0.1.38/logo-outline.mp4",
          poster: "/releases/0.1.38/logo-outline.jpg",
          alt: "Clicking through favorites: the open one gets an outline in its logo’s colours, Figma’s, Spotify’s green, Apple’s blue, and an ink outline for GitHub",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Option-click opens Split View",
        body: "Option-click a link and it opens beside the page in Split View, as in Arc, instead of downloading it, which is what Chromium does. ⌘⌥-click opens it in a split too. Thank you, Abhishek Kanani, for #298.",
        media: {
          src: "/releases/0.1.38/option-click.mp4",
          poster: "/releases/0.1.38/option-click.jpg",
          alt: "On a page of reading notes, an Option-click on Grid systems opens it in Split View beside the notes",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A search engine for each space",
        body: "Right-click a space, or open Edit Space, and pick its search engine: DuckDuckGo for work, Google at home. Spaces left on Default follow the one in Settings. Thank you, johnklayton2001-arch, for #306.",
        media: {
          src: "/releases/0.1.38/space-search-engine.mp4",
          poster: "/releases/0.1.38/space-search-engine.jpg",
          alt: "A right-click on the Studio space header opens its menu; Search Engine shows Default (Google) ticked, then Ecosia, Qwant, DuckDuckGo, Yahoo Search, Google, Microsoft Bing, Perplexity and Brave",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘T in this space only",
        body: "Settings ▸ Advanced ▸ “Search only the current space’s tabs” keeps the command bar’s open tabs to the space you’re in. A page open only in another space shows as history instead. It’s off by default, as in Arc. Thank you, johnklayton2001-arch, for #307.",
        media: {
          src: "/releases/0.1.38/command-bar-scope.png",
          alt: "Settings ▸ Advanced with “Search only the current space’s tabs” ticked under Address Bar",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Address bar, in Settings",
        body: "Settings ▸ Tabs starts with the choice onboarding gives you: the address bar in the sidebar, as in Arc, or in a toolbar above the page. Thank you, johnklayton2001-arch, for #305.",
        media: {
          src: "/releases/0.1.38/address-bar.png",
          alt: "Settings ▸ Tabs starting with Address Bar: At the top of the sidebar, or In a toolbar above the page",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "A space with no colour",
        body: "In the theme editor, − takes away the last colour, and with none left the space gets Arc’s colourless theme, a soft violet tint in light and dark. Thank you, Abhishek Kanani, for #300.",
        media: {
          src: "/releases/0.1.38/theme-no-colour.mp4",
          poster: "/releases/0.1.38/theme-no-colour.jpg",
          alt: "In the theme editor, − takes away one colour, then the last, leaving “Tap to pick a color for this space”; the editor closes on Arc’s colourless theme",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The Library at Arc’s width",
        body: "The Library opens 417 pt wide however narrow you keep the tab sidebar, as in Arc, and gives way to the page in a window narrower than Arc allows. Thank you, franvz9, for #302.",
        media: {
          src: "/releases/0.1.38/library-width.mp4",
          poster: "/releases/0.1.38/library-width.jpg",
          alt: "With a narrow tab sidebar, a click on the Library button opens the Library at Arc’s 417 pt beside the page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The (i) in ⌘T",
        body: "The (i) at the end of the command bar’s field now does what it does in Arc: it explains that your search engine sees what you type for suggestions, with a way to Search Settings… and a Dismiss that hides it for good. Thank you, Abhishek Kanani, for #314.",
        media: {
          src: "/releases/0.1.38/command-bar-notice.mp4",
          poster: "/releases/0.1.38/command-bar-notice.jpg",
          alt: "⌘T opens the command bar; a click on the (i) at the end of the field shows “We talk to your search engine to help us suggest results” with Search Settings… and Dismiss",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Dots that show their icon",
        body: "When the space dock is squeezed into dots, the one under the pointer widens and shows its icon, as in Arc. Thank you, Németh Gábor, for asking in #252.",
        media: {
          src: "/releases/0.1.38/dock-hover.mp4",
          poster: "/releases/0.1.38/dock-hover.jpg",
          alt: "A space dock squeezed into dots by twelve spaces; as the pointer moves along, each dot under it widens and shows its emoji, with the space’s name above",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘S without the jump",
        body: "While ⌘S slides the sidebar in or out, the page and the toolbar stay where they are instead of jumping at the right edge. Thank you, Sagar Dagdu, for #317 and the fix in #318.",
        media: {
          src: "/releases/0.1.38/sidebar-slide.mp4",
          poster: "/releases/0.1.38/sidebar-slide.jpg",
          alt: "On a release board page, ⌘S slides the sidebar out and back in while the page and its right-aligned buttons stay still",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Capture a Peek",
        body: "⌘⇧2 over a Peek captures the Peek’s page, in the Peek. ⌘⇧ and a digit can also be recorded as a shortcut again. Thank you, Grigoriy, for #320 and #321.",
        media: {
          src: "/releases/0.1.38/peek-capture.mp4",
          poster: "/releases/0.1.38/peek-capture.jpg",
          alt: "Shift-click opens Grid systems in a Peek; ⌘⇧2 dims the Peek with “Drag to capture a portion of this page”, a drag picks a paragraph and the capture menu offers Copy, Save…, Send To…, New Easel and Retake",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Copy every picked link",
        body: "⌘- or ⇧-click tabs in the sidebar, then ⇧⌘C: every picked link is copied, one per line, in sidebar order and without trackers. Thank you, adhiboud, for #322.",
        media: {
          src: "/releases/0.1.38/copy-links.mp4",
          poster: "/releases/0.1.38/copy-links.jpg",
          alt: "⌘-clicks pick Hacker News, Are.na and Instrument Serif in the sidebar; ⇧⌘C shows Arc’s “Copied item links” toast",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Help improve Cra, if you like",
        body: "Setup and Settings ▸ Privacy now ask whether to send anonymous daily usage stats and crash reports. Both are off unless you turn them on, never include the sites you visit, and Show What’s Sent lists every field. They go to crabrowser.app and nowhere else.",
        media: {
          src: "/releases/0.1.38/sharing.png",
          alt: "Settings ▸ Privacy ▸ Data: Share anonymous usage stats, off, and Crash reports, Ask each time, with what is sent explained and a Show What’s Sent button",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Fixes",
        items: [
          "A full-screen window can’t be dragged inside its Space, and the traffic lights follow it in and out of full screen (#308, franvz9).",
          "Picture in Picture opens again on the display you left it on, and a space picked in a Little Window stays with that window (#316, Boris Smiyan).",
          "With the sidebar hidden, the floating sidebar slides out in front of a Peek, not behind it (#295, Artik).",
          "An Easel expanded from a Peek shows the space’s backdrop, not a black canvas (#309, Grigoriy).",
          "An extension loaded unpacked no longer shows up twice after a restart (#299, Abhishek Kanani).",
          "An extension popup’s red close button can be clicked to its lower edge (#296, Quinn Battersby).",
          "A quick swipe right after leaving the Library goes on to the next space, and swipes over the Library’s lists work.",
          "The built-in GitHub, GitLab and Jira live folders work in a copy of Cra opened straight from Downloads or the disk image.",
        ],
      },
    ],
    changes: {
      added: [
        "Sync spaces, settings and shortcuts between Macs through iCloud or a folder (#289, Peter Nielsen)",
        "A built-in MCP server so your AI agents can use Cra, off by default (#193, Daddio)",
        "Translate a page: Arc’s toolbar button, “Translation Available” in the URL field and Arc’s popover; CEF cef-156.0.26-codecs7 (#310, Artik)",
        "Live folder plugins with GitHub, GitLab and Jira, installed from a ZIP in Settings ▸ Plugins (#294, Grigoriy)",
        "Music notes over a playing music favorite (#303, Nuwan Perera)",
        "Opt-in: outline the open favorite in its logo’s colours (#267, Ben Breslow)",
        "Option-click opens a link in Split View (#298, Abhishek Kanani)",
        "A search engine for each space (#306, johnklayton2001-arch)",
        "Settings ▸ Advanced: search only the current space’s tabs in ⌘T (#307, johnklayton2001-arch)",
        "Settings ▸ Tabs: choose where the address bar goes (#305, johnklayton2001-arch)",
        "⇧⌘C copies every picked tab’s link (#322, adhiboud)",
        "Opt-in daily usage stats and crash reports, asked in setup",
      ],
      changed: [
        "Full screen with the sidebar hidden fills the screen; the edge reveals the sidebar over full-screen video (#315, Boris Smiyan)",
        "The theme editor’s − empties the pad to Arc’s colourless theme (#300, Abhishek Kanani)",
        "The Library is Arc’s 417 pt wide and gives way to the page in narrow windows (#302, franvz9)",
        "The command bar’s (i) opens Arc’s search-suggestions notice (#314, Abhishek Kanani)",
        "A hovered squeezed dock dot takes the wide cell and shows its icon (#252, Németh Gábor)",
        "⌘⇧2 over a Peek captures the Peek (#320, Grigoriy)",
        "Picture in Picture remembers its display; a Little Window’s space pick stays in that window (#316, Boris Smiyan)",
      ],
      fixed: [
        "The page and toolbar jumped while ⌘S slid the sidebar (#317, Sagar Dagdu)",
        "A full-screen window could be dragged inside its Space (#308, franvz9)",
        "The floating sidebar opened behind a Peek (#295, Artik)",
        "An Easel expanded from a Peek showed a black canvas (#309, Grigoriy)",
        "An unpacked extension with a copy in Cra’s Extensions folder loaded twice (#299, Abhishek Kanani)",
        "The extension popup’s close button lost clicks at its lower edge (#296, Quinn Battersby)",
        "⌘⇧2 was recorded as ⌘⇧@ (#321, Grigoriy)",
        "A swipe right after leaving the Library rubber-banded, and the Library’s lists took swipes",
        "Built-in live folder plugins were refused when Cra ran from a path under /private, such as a translocated copy",
      ],
    },
  },
  {
    version: "0.1.37",
    date: "2026-11-09",
    sponsors: [
      { login: "jelenajansson", name: "Jelena Jansson" },
      { login: "jake-dev-99", name: "Jake Allen" },
    ],
    title: "Back to where the link came from",
    summary:
      "Back on a tab a link opened now closes it and takes you to the tab it came from, and every tab keeps its back and forward list across a relaunch, as in Arc. The sidebar was measured against Arc again: it goes as narrow as Arc’s with Arc’s narrow header, snaps and drags shut like Arc’s, comes out of hiding on Arc’s timing and spring, and its + opens Arc’s creation menu. Downloads pause, resume and cancel from their row, the page menu has Arc’s one “Open Link in New Tab”, File has Share…, the command bar has Arc’s sizes, and there’s a Violet app icon. Thank you, Grigoriy, Peter Rojs and Fred Blaise for pull requests; and Wladimir, Fred Blaise, Bas van Zanten, franvz9, Mike Gray, Yunus Johnson, Markús Kötterheinrich, Markkojak, Michal Černý, croax and Jelena Jansson for the reports.",
    highlights: [
      {
        title: "Back closes a link’s tab",
        body: "A tab opened by a link, a page’s window.open or a link in a Peek remembers the tab it came from. Back walks the page’s own history first; with nothing behind it, Back closes the tab and shows the tab it came from again, as in Arc. Pinned tabs and split panes keep Back for their own history. Thank you, Fred Blaise, for #273.",
        media: {
          src: "/releases/0.1.37/back-closes-tab.mp4",
          poster: "/releases/0.1.37/back-closes-tab.jpg",
          alt: "On a page of reading notes, a click on Grid systems opens it in a new tab; Back in the toolbar closes that tab and the reading notes are in front again",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Page history survives a relaunch",
        body: "Every tab keeps its back and forward list, with each page’s scroll position, when you quit and open Cra again, the way Arc keeps Chromium’s session history. Reopening a closed tab with ⇧⌘T brings its history back too. Thank you, Fred Blaise, for asking in #273.",
      },
      {
        title: "A sidebar as narrow as Arc’s",
        body: "Drag the sidebar’s edge down to 164 pt, as in Arc. Below 212 pt the header turns into Arc’s narrow one, with ← → and a ••• popover for Reload and Toggle Sidebar. A slow drag snaps to 228 pt, where four favorites fit, with a tick; drag under 82 pt and the sidebar hides, with Arc’s tip about ⌘S the first time. Thank you, Bas van Zanten, for #287.",
        media: {
          src: "/releases/0.1.37/narrow-sidebar.mp4",
          poster: "/releases/0.1.37/narrow-sidebar.jpg",
          alt: "The sidebar’s edge is dragged in: it holds at 228 pt, goes on to 164 pt where the header turns into Arc’s narrow one, then under 82 pt the sidebar hides and a toast says you can use ⌘S to show and hide it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The hidden sidebar, on Arc’s timing",
        body: "With the sidebar hidden, the pointer now waits a tenth of a second at the window’s edge before the sidebar comes out, so brushing the edge no longer flickers it. It springs in on Arc’s curve with Arc’s tight soft shadow, and stays out until the pointer is well past it. Favorite icons are 16 pt, the URL pill and the favorite tiles share Arc’s hover, and section titles use Arc’s ink. Thank you, Jelena Jansson, for #293.",
        media: {
          src: "/releases/0.1.37/hidden-sidebar.mp4",
          poster: "/releases/0.1.37/hidden-sidebar.jpg",
          alt: "With the sidebar hidden, the pointer rests at the window’s left edge and the sidebar springs out with a soft shadow; the pointer passes over the favorites and the URL pill, then moves away and the sidebar slides back",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s + menu",
        body: "The + at the bottom of the sidebar opens Arc’s creation menu, New Space, New Folder, New Easel, New Boost, New Split and New Tab, in the space’s own colours, with the + turning into × while it’s open. Thank you, Grigoriy, for #271.",
        media: {
          src: "/releases/0.1.37/plus-menu.mp4",
          poster: "/releases/0.1.37/plus-menu.jpg",
          alt: "A click on the + at the bottom of the sidebar opens Arc’s menu in the space’s colours: New Space, New Folder, New Easel, New Boost, New Split and New Tab, with the + turned into ×; the pointer moves up through the rows",
          width: 1120,
          height: 840,
        },
      },
      {
        title: "Tabs dropped on a folder",
        body: "A tab dropped on a folder goes in at the top and the folder stays shut, as in Arc; the tab you were on peeks out under it. Folders no longer spring open while you hover with a tab. Thank you, Yunus Johnson, for #266.",
        media: {
          src: "/releases/0.1.37/folder-drop.mp4",
          poster: "/releases/0.1.37/folder-drop.jpg",
          alt: "The Are.na tab is dragged onto the closed Reading list folder: the folder stays shut and Are.na peeks out under it; a click opens the folder with Are.na first, above Typography and Color theory",
          width: 720,
          height: 1120,
        },
      },
      {
        title: "Back to the pinned page with a double-click",
        body: "Double-click a favorite that has wandered away from its pinned page and it goes back there, the same as Back to Pinned Page in its menu. A single click still just opens it. Thank you, Mike Gray, for #264.",
        media: {
          src: "/releases/0.1.37/favorite-double-click.mp4",
          poster: "/releases/0.1.37/favorite-double-click.jpg",
          alt: "The Wikipedia favorite shows the Typography article; a double-click on its tile takes it back to Wikipedia’s main page",
          width: 1520,
          height: 456,
        },
      },
      {
        title: "Downloads you can pause",
        body: "Right-click a download, in the tray or on Library ▸ Downloads, for Arc’s menu: Open, Copy, Show in Finder, Cancel Download, Hide from Cra and Move to Trash, plus Pause and Resume. The bin over the Library button carries a progress ring while downloads run, and quitting asks Arc’s “Downloads in progress” first. Thank you, franvz9, for #272.",
        media: {
          src: "/releases/0.1.37/download-pause.mp4",
          poster: "/releases/0.1.37/download-pause.jpg",
          alt: "On Library ▸ Downloads, a right-click on a running download shows Show in Finder, Pause Download and Cancel Download; Pause turns the row to “Paused”, and a second right-click resumes it",
          width: 1300,
          height: 800,
        },
      },
      {
        title: "One “Open Link in New Tab”",
        body: "A link’s right-click menu has Arc’s single “Open Link in New Tab”, which opens the tab behind the page you’re reading, as Arc does. Settings ▸ Tabs has a switch if you’d rather go to the new tab. The menu’s labels now come from Chromium in your language, and the image search names your search engine. Thank you, Wladimir, for #276, and Quinn Battersby, for asking for background tabs in #183.",
        media: {
          src: "/releases/0.1.37/open-link-new-tab.mp4",
          poster: "/releases/0.1.37/open-link-new-tab.jpg",
          alt: "A right-click on the Typography basics link shows Open Link in New Tab first, then New Window, Split View, Little Window and Incognito Window; the new tab appears in the sidebar while the reading notes stay in front, and the same happens for Colour theory",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "File ▸ Share…",
        body: "File ▸ Share… opens the Mac’s share menu (AirDrop, Mail, Messages, Notes…) for the page in front. The File menu now has Arc’s five sections, New Space… heads the Spaces menu and New Folder… moved to Tabs, where Arc keeps them. Thank you, Markkojak, for #279.",
        media: {
          src: "/releases/0.1.37/file-menu.png",
          alt: "Cra’s File menu in Arc’s five sections: the new tab and window rows, Open Command Bar, New Profile and New Easel, Close Window and Close Tab, then Share…, the captures, Save Page As and Print",
          width: 488,
          height: 924,
        },
      },
      {
        title: "Arc’s ⌘T",
        body: "The command bar has Arc’s sizes: a 64 pt search row, rows on a 50 pt pitch and “Search or Enter URL…”. The selected row and the info badge take the space’s colours on Arc’s neutral grey panel. Thank you, Peter Rojs, for #268.",
        media: {
          src: "/releases/0.1.37/command-bar.mp4",
          poster: "/releases/0.1.37/command-bar.jpg",
          alt: "⌘T opens the command bar on Arc’s grey panel with “Search or Enter URL…” and open tabs to switch to; typing “colour” fills it with suggestions, and the arrow keys move the selected row in the space’s colour",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A Violet app icon",
        body: "Settings ▸ General ▸ App Icon has a fourth icon, Violet: Arc’s deep violet tile with the ribbons in warm, magenta, orchid and blue-violet, and the edge in the colour of Arc’s rim. The picker’s tiles are bigger and sharper on 1x displays. Thank you, Wladimir, for #259.",
        media: {
          src: "/releases/0.1.37/violet-icon.png",
          alt: "Settings ▸ General ▸ App Icon with five tiles: Segments, Midnight, Mono, the new Violet, a deep violet tile with warm, magenta, orchid and blue-violet ribbons, and Custom",
          width: 1556,
          height: 1018,
        },
      },
      {
        title: "Little Windows that pick their space",
        body: "In Air Traffic Control, a route that opens in a Little Window can now name its space: the page opens in that space’s profile, signed in where that space is, and ⌘O sends it there. Thank you, Markús Kötterheinrich, for #258.",
        media: {
          src: "/releases/0.1.37/little-window-space.png",
          alt: "Air Traffic Control with a route for figma.com that opens in a Little Window, with a second popup under it set to the Studio space, a youtube.com route to the Personal space and the default set to Most Recent Space",
          width: 1556,
          height: 1018,
        },
      },
      {
        title: "Fixes",
        items: [
          "Cra no longer comes to the front by itself every five minutes when a Google Calendar favorite refreshes, or when a page opens behind (#274, Fred Blaise).",
          "A tab dragged out of a space keeps the space’s profile, so it stays signed in (#288, Bas van Zanten).",
          "A page behind the tab you’re reading waits until its tab is shown to ask for the camera or microphone, as in Chrome (#286, Wladimir).",
          "A Little Window from a full-screen window opens over it, not on a black screen of its own (#277, Wladimir).",
          "No more grey flash over a full-screen window every minute or two (#261, Wladimir).",
          "Tab sleeping works after the Mac wakes: muted YouTube tabs no longer count as playing (#275, Wladimir).",
          "A space swipe flick ticks like a slow one (#260, Wladimir).",
          "Picture in Picture never shows Chromium’s controls under Cra’s, and its buttons follow Arc’s sizes (#262, Wladimir).",
          "Tab Cleanup can wait 90 or 180 days, and a setting from a newer Cra no longer resets settings.json (#278, Wladimir).",
          "Tabs on one site keep their own icons after a relaunch, GitLab’s pipeline icons included (#291, Grigoriy).",
          "Extensions get the right tab back from chrome.tabs.create, which Dashlane’s device check needs (#292, croax).",
          "Claude in Chrome’s side panel can reach its extension (#265, Michal Černý).",
          "Option+← and → from Logi Options+ switch spaces over the sidebar (#285, Fred Blaise).",
          "Easel text blocks pick with one click and edit with two, and deleting an Easel asks Arc’s question (#270, Grigoriy).",
          "Settings’ sidebar selection sits inset and panes no longer scroll under the header (#269, Peter Rojs).",
        ],
      },
    ],
    changes: {
      added: [
        "Back on a link’s tab closes it and returns to the tab it came from (#273, Fred Blaise)",
        "Tabs keep their back and forward list across a relaunch; CEF cef-156.0.26-codecs5 (#273, Fred Blaise)",
        "Pause, Resume and Arc’s download row menu; a progress ring on the bin; “Downloads in progress” on quit (#272, franvz9)",
        "File ▸ Share… and Arc’s File menu sections (#279, Markkojak)",
        "A double-click on a favorite away from its pinned page goes back there (#264, Mike Gray)",
        "A Violet app icon (#259, Wladimir)",
        "Air Traffic Control: a Little Window route can pick its space (#258, Markús Kötterheinrich)",
        "Tab Cleanup after 90 or 180 days (#278, Wladimir)",
        "Settings ▸ Tabs: “Open Link in New Tab” switches to the new tab (#276, Wladimir)",
        "Option+← and → over the sidebar switch spaces, for Logi Options+ (#285, Fred Blaise)",
      ],
      changed: [
        "The sidebar goes down to 164 pt with Arc’s narrow header, snaps to 228 pt and drags shut under 82 pt (#287, Bas van Zanten)",
        "The hidden sidebar waits 0.1 s at the edge, springs and shadows like Arc’s; 16 pt favorite icons, Arc’s hover and ink (#293, Jelena Jansson)",
        "The sidebar + opens Arc’s creation menu (#271, Grigoriy)",
        "A tab dropped on a folder goes in at the top and the folder stays shut (#266, Yunus Johnson)",
        "The page menu has Arc’s one “Open Link in New Tab”, behind the page, with Chromium’s localized labels (#276, Wladimir)",
        "The command bar has Arc’s ⌘T sizes and the space’s colours (#268, Peter Rojs)",
        "Easel: one click picks a text block, a double click edits it; Arc’s delete dialog (#270, Grigoriy)",
        "Settings: the sidebar selection is inset, panes clip under the header (#269, Peter Rojs)",
        "Picture in Picture controls follow Arc’s size classes (#262, Wladimir)",
        "Each tab keeps its own favicon across relaunches, data: icons included (#291, Grigoriy)",
      ],
      fixed: [
        "Cra came to the front every five minutes with a Calendar favorite, and when pages opened behind (#274, Fred Blaise)",
        "A tab dragged out of a space lost the space’s profile and its sign-ins (#288, Bas van Zanten)",
        "A hidden page’s camera or microphone request came up over the tab in front (#286, Wladimir)",
        "A Little Window from a full-screen window opened on a black Space of its own (#277, Wladimir)",
        "A grey pane flashed over a full-screen window, and released page windows stayed behind (#261, Wladimir)",
        "Tab sleeping refused every YouTube tab as playing after the Mac slept; a wake now runs a pass (#275, Wladimir)",
        "Space swipe flicks didn’t tick (#260, Wladimir)",
        "Chromium’s Picture in Picture controls showed under Cra’s (#262, Wladimir)",
        "A settings.json from a newer Cra was set aside as corrupt (#278, Wladimir)",
        "chrome.tabs.create returned the id of a tab Cra had closed; CEF cef-156.0.26-codecs6 (#292, croax)",
        "Claude in Chrome’s side panel counted as a tab and couldn’t reach its extension; CEF cef-156.0.26-codecs4 (#265, Michal Černý)",
        "cra://open with background=1 brought Cra to the front",
      ],
    },
  },
  {
    version: "0.1.36",
    date: "2026-11-08",
    title: "Cra for Intel Macs",
    summary:
      "Cra now runs on Intel Macs. From this release on, every version comes in two downloads, one for Apple silicon and one for Intel, with the same Chromium, the same patches and automatic updates. Also new: Arc’s icon picker for folders, Arc’s dots for spaces without an icon, Open Link in Split View, a toast when a page takes long to answer or an update waits behind a hidden sidebar, and an option to start on a new tab. Links handed off from Safari on your iPhone open in Cra. Thank you, Grigoriy, Quinn Battersby and jerry699, for pull requests, and TearsOfCloud, Markús Kötterheinrich, Quinn Battersby, Markkojak, prithsr and carbonado for the reports.",
    highlights: [
      {
        title: "Cra for Intel Macs",
        body: "Cra is no longer Apple silicon only. Every release now ships a build for Intel Macs, made from the same code with Cra’s own Chromium and all its patches, signed and notarized by Apple, and updating itself from its own feed. On crabrowser.app/download, choose “Download Cra for Intel”; the install command picks the right build for your Mac on its own. Requires macOS 14 or later. Thank you, jerry699, for the Intel work in #235 and for asking in #236.",
      },
      {
        title: "Folder icons",
        body: "Right-click a folder ▸ Change Icon… for Arc’s picker of 24 symbols. The symbol sits on the folder’s front panel and turns with it as the folder opens, drawn the way Arc draws it, as are the GitHub and GitLab live folder marks. Thank you, Grigoriy, for #250.",
        media: {
          src: "/releases/0.1.36/folder-icons.mp4",
          poster: "/releases/0.1.36/folder-icons.jpg",
          alt: "A right-click on the Launch folder opens its menu; Change Icon… opens Arc’s picker of 24 symbols under the folder; the pointer passes the heart and the planet and picks the bolt, which appears on the folder’s front panel",
          width: 1120,
          height: 840,
        },
      },
      {
        title: "Dots for spaces",
        body: "Remove a space’s icon and the dock shows Arc’s dot for it: black on a light space, white on a dark one, stronger for the space you’re in. When there are too many spaces for the dock, every space but the open one becomes a small dot, as in Arc. Arc spaces imported without an icon stay that way. Thank you, TearsOfCloud, for #252.",
        media: {
          src: "/releases/0.1.36/space-dots.mp4",
          poster: "/releases/0.1.36/space-dots.jpg",
          alt: "The space dock with two spaces that have no icon: each shows a dot; clicks move from the palette space to the dark space’s white dot, the tent, the light space’s dark dot and back",
          width: 900,
          height: 640,
        },
      },
      {
        title: "Open Link in Split View",
        body: "Right-click a link ▸ Open Link in Split View opens it as a new pane beside the page you’re on, up to four panes. From a pinned tab the split opens in Today, as Add Split View does. Arc never had this item; ⌥-click still downloads the link. Thank you, Markús Kötterheinrich, for #257.",
        media: {
          src: "/releases/0.1.36/link-split.mp4",
          poster: "/releases/0.1.36/link-split.jpg",
          alt: "On a page of reading notes, a right-click on the Color theory link opens the link menu; Open Link in Split View opens Wikipedia’s Color theory as a pane beside the notes",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A page that takes long to answer",
        body: "When a site accepts the connection but sends nothing for 10 seconds, a toast says “Still waiting for <site> to respond”, with Stop Loading, instead of a blank page. It goes as soon as the page arrives. Thank you, Quinn Battersby, for #256.",
        media: {
          src: "/releases/0.1.36/slow-response.mp4",
          poster: "/releases/0.1.36/slow-response.jpg",
          alt: "A new tab for example.com stays blank while the site doesn’t answer; after 10 seconds a toast at the top right says “Still waiting for example.com to respond” with a Stop Loading button",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Updates with the sidebar hidden",
        body: "The “An update is ready!” banner lives in the sidebar, so with the sidebar hidden it now comes as a toast in the window in front, with Restart (or Update, when automatic updates are off). It shows once a launch for each update.",
        media: {
          src: "/releases/0.1.36/update-toast.mp4",
          poster: "/releases/0.1.36/update-toast.jpg",
          alt: "With the sidebar hidden, a toast slides in at the top right of the window: “An update is ready!” with Restart and a close button",
          width: 1100,
          height: 520,
        },
      },
      {
        title: "Start on a new tab",
        body: "Settings ▸ Advanced ▸ When opening Cra, start on a new tab: Cra opens with your tabs where they were, none of them loaded, and the command bar waiting for a new tab. Off by default, as Arc always opens on your last tab. chrome://settings no longer shows On startup, as in Arc: CEF reset it at every launch and Cra restores its own tabs. Thank you, carbonado, for asking.",
        media: {
          src: "/releases/0.1.36/start-new-tab.png",
          alt: "Cra just opened: the sidebar keeps every tab with none selected, no page is loaded, and the command bar waits for a new tab with suggestions",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Fixes",
        items: [
          "App Shortcuts set in System Settings for Hide or Show Sidebar work, because the View menu retitles its rows as soon as the sidebar changes (#253, Markkojak).",
          "An extension that brings a tab forward no longer raises a Cra window on another monitor over the app you’re using (#239, prithsr).",
          "Pages handed off from Safari on your iPhone open in Cra, following Air Traffic Control (#254, Quinn Battersby).",
          "The “Cra updated!” card stays open after What’s new, so Sponsor Cra is still a click away.",
        ],
      },
    ],
    changes: {
      added: [
        "Cra for Intel Macs: Cra-Intel.dmg and Cra-Intel.zip with their own update feed (#235, #236, jerry699)",
        "Folder icons: Change Icon… with Arc’s 24 symbols (#250, Grigoriy)",
        "Open Link in Split View in a link’s right-click menu (#257, Markús Kötterheinrich)",
        "A toast for a page still waiting for its first response, with Stop Loading (#256, Quinn Battersby)",
        "An update toast while the sidebar is hidden",
        "Settings ▸ Advanced: When opening Cra, start on a new tab (carbonado)",
        "iPhone Safari Handoff opens in Cra (#254, Quinn Battersby)",
      ],
      changed: [
        "Spaces without an icon show Arc’s dot, and a squeezed dock shows dots (#252, TearsOfCloud)",
        "chrome://settings has no On startup page, as in Arc; CEF cef-156.0.26-codecs3 (carbonado)",
        "The “Cra updated!” card stays open after What’s new",
      ],
      fixed: [
        "App Shortcuts for Hide/Show Sidebar, Toolbar and Pinned Tabs did nothing (#253, Markkojak)",
        "An extension activating a tab raised a Cra window on another monitor (#239, prithsr)",
      ],
    },
  },
  {
    version: "0.1.35",
    lede: "A side-by-side sweep of Arc found what Cra was still missing, and this release fills it in: Boosts, Easels, Arc’s Library pages, Previews for Gmail and Google Calendar, and AppleScript. uBlock Origin and other Manifest V2 extensions run again.",
    date: "2026-11-08",
    title: "Boosts, Easels and the rest of Arc’s Library",
    summary:
      "A side-by-side sweep of Arc found what Cra was still missing, and this release fills it in: Boosts with Arc’s editor, Easels, Arc’s Library pages for Media, Easels, Boosts, Downloads and Archived Tabs, Previews for Gmail and Google Calendar favorites, AppleScript, and dozens of Arc’s menu items and settings. uBlock Origin and other Manifest V2 extensions run again, a Peek waits on its tab, and Picture in Picture looks like Arc’s. Thank you, Grigoriy, for two pull requests, jerry699 for Intel support, and Wladimir, franvz9, Balajitechlabs, Fred Blaise and Benjamin Wood for the reports.",
    highlights: [
      {
        title: "Boosts",
        body: "Type “New Boost” in the command bar on any site for Arc’s Boost editor: a colour for the page, its fonts, size and case, Zap to click away what you don’t want, and Code for your own CSS and JavaScript, with Arc’s eyedropper to pick an element and its hammer for DevTools. The editor grows in and widens for Code as Arc’s does, measured frame by frame. Library ▸ Boosts lists them with each site’s icon; hover for the switch, right-click to rename or delete.",
        media: {
          src: "/releases/0.1.35/boost-editor.mp4",
          poster: "/releases/0.1.35/boost-editor.jpg",
          alt: "On crabrowser.app, New Boost grows the Boost editor in at the window’s right; the colour knob is dragged and the page turns green, then purple, then brown; a font is picked and the headings change; Code widens the editor to its CSS panel",
          width: 1520,
          height: 1382,
        },
      },
      {
        title: "Easels",
        body: "File ▸ New Easel (⌃⇧E) opens a canvas over the space’s backdrop with Arc’s tools: pictures, text, ellipses, rectangles, arrows and freehand, the text pill’s +, Aa and −, and Duplicate. A picked picture shows Arc’s outline and corner handles and resizes from its corners keeping its shape. The capture menu sends a capture to a new or existing easel.",
        media: {
          src: "/releases/0.1.35/easel-tools.mp4",
          poster: "/releases/0.1.35/easel-tools.jpg",
          alt: "On a new Untitled Easel, a rectangle is drawn and then resized from its corner, an ellipse drawn beside it, a freehand zigzag below, an arrow, and a line of text",
          width: 1520,
          height: 1382,
        },
      },
      {
        title: "Library ▸ Easels",
        body: "Your easels as Arc shows them: cards with each easel drawn small, its pink squiggle and title. A click opens it in Peek on a black canvas, ⤢ makes it a tab, and right-click deletes it.",
        media: {
          src: "/releases/0.1.35/easels-library.mp4",
          poster: "/releases/0.1.35/easels-library.jpg",
          alt: "Library ▸ Easels shows two easel cards with small drawings; a click on the second opens it in Peek, on a black canvas with a close and an expand button beside it",
          width: 1520,
          height: 1382,
        },
      },
      {
        title: "Library ▸ Media",
        body: "Turn on Media in the Library and your recent screenshots, pictures and videos show in Arc’s grid, videos with a ▶. A click opens Arc’s preview over the dimmed window, grown out of the thumbnail: ‹ › or the arrow keys step through, Esc closes, and Open in Preview hands it to the Mac. Right-click for Copy Image, Send via iMessage, AirDrop, Show in Finder and Hide from Cra. Right-click the Media button to choose the folders. Nothing leaves your Mac.",
        media: {
          src: "/releases/0.1.35/media-preview.mp4",
          poster: "/releases/0.1.35/media-preview.jpg",
          alt: "Library ▸ Media shows a grid of screenshots; a click grows one into a large preview over the dimmed window, with its name, age and Open in Preview; the arrow keys step to the next pictures and Esc closes it",
          width: 1520,
          height: 1382,
        },
      },
      {
        title: "Arc’s Library pages",
        body: "Downloads and Archived Tabs get Arc’s Filter: how a tab was closed, which space or Little Window it was in, which profile a file came from. An archived tab shows Arc’s bin and restore buttons on hover, Downloads lists files still downloading with their progress (#245, franvz9), and the Library’s colours follow your space. Nothing in the sidebar shows through the open Library any more.",
        media: {
          src: "/releases/0.1.35/library-filter.mp4",
          poster: "/releases/0.1.35/library-filter.jpg",
          alt: "Library ▸ Boosts: hovering Readable HN shows its switch, which turns it off and on again; Archived Tabs: hovering a tab shows a bin and a restore arrow, Filter opens Arc’s panel and Auto-Closed narrows the list",
          width: 900,
          height: 1100,
        },
      },
      {
        title: "Previews for Gmail and Google Calendar",
        body: "Hover a Gmail favorite for your unread mail in Arc’s card, with the sender, age, subject and first lines; a click opens the mail, ＋ writes a new one. A Google Calendar favorite shows today’s timeline, counts down to your next meeting on the tile, offers a Join link from two minutes before a call, and Join Meeting (⌃⌘J) opens the call. Its right-click menu has Arc’s Live Calendar settings. Both read with your space’s own Google sign-in.",
        media: {
          src: "/releases/0.1.35/favorite-previews.mp4",
          poster: "/releases/0.1.35/favorite-previews.jpg",
          alt: "A dark card beside the favorites lists sample unread mail, each with a sender, age, subject and two lines, and a ＋ button; then a Calendar card shows today’s timeline with meetings and Join buttons",
          width: 1400,
          height: 1000,
        },
      },
      {
        title: "uBlock Origin and Manifest V2",
        body: "Cra’s Chromium build keeps Manifest V2 extensions working, so uBlock Origin and other MV2 extensions install, import and run again; get uBlock Origin from its GitHub releases and add it with Settings ▸ Extensions ▸ Add Unpacked Extension. localhost, 127.0.0.1 and *.localhost open in Developer Mode, as in Arc. Thank you, Balajitechlabs, for #228.",
      },
      {
        title: "Peek waits on its tab",
        body: "A link opened from inside a Peek no longer closes it: as in Arc, the Peek waits on its tab and comes back with it, at the same page and scroll, when you return. Clicking another tab’s row hides it rather than closing it. Thank you, franvz9, for #242.",
      },
      {
        title: "Arc’s menus and settings",
        body: "Stay On Top, Save Page As (⇧⌘S), Copy URL as Quote (⌃⇧⌘C), Copy URL without trackers, Use Selection to Find and Jump to Selection (⌘J), Reveal Tab (⌃Space), Archive Tabs Below, Collapse Pinned Tabs and All Folders, Appearance for websites, Cast…, Capture Full Page and Portrait Mode, Open in Split View, Change Icon… and Share ▸ on tab rows, Help ▸ Essential Keyboard Shortcuts, Show Little Window “Open In” Menu (⇧⌘O), ⌘{ ⌘} F12 ⌘9 and ⌃⇧1–4. Settings gain Block cookie banners, website theme data, window dragging from the top of webpages, sound effects, restoring windows, Archive Little Windows after, and Your Data and Settings per profile. AppleScript uses Arc’s dictionary, with JavaScript off by default. Keep Cra in the menu bar after ⌘Q is a new opt-in (#231, Balajitechlabs).",
      },
      {
        title: "Picture in Picture and the sidebar",
        items: [
          "Picture in Picture loses Chrome’s strip and gets Arc’s top bar, scrim and size limits (#246, Wladimir).",
          "The mouse’s back and forward buttons over the sidebar switch spaces (#233, Fred Blaise).",
          "A hovered tab’s name runs up to its ✕ (#243, Wladimir).",
          "Live folder emblems turn with the folder (#234, Grigoriy).",
          "Live folders get Arc’s Pull Requests submenu and repository filters (#229, Grigoriy).",
          "The sidebar’s ⌘S slide and the toolbar’s right-hand spacing follow Arc’s, measured again.",
        ],
      },
      {
        title: "Fixes",
        items: [
          "While a Chrome “started debugging this browser” bar showed, clicks landed one bar too low (#241, Benjamin Wood).",
          "Tab sleeping kept a slept tab’s colours, closes more under critical memory pressure and logs one line per pass (#237, Wladimir).",
          "Cra builds on Intel Macs from source, with an Intel CEF published (#235, jerry699).",
          "CEF 156.0.26 (Chromium 156.0.8078.88).",
        ],
      },
    ],
    changes: {
      added: [
        "Boosts: New Boost, the editor, Zap, CSS/JS with the eyedropper and hammer, Library ▸ Boosts",
        "Easels: File ▸ New Easel (⌃⇧E), Library ▸ Easels, capture to an easel, resizing pictures",
        "Library ▸ Media with Arc’s preview and menu",
        "Previews for Gmail and Google Calendar favorites, Live Calendar and Join Meeting (⌃⌘J)",
        "Arc’s Filter on Downloads and Archived Tabs",
        "AppleScript with Arc’s dictionary",
        "Arc’s menu items: Stay On Top, Save Page As, Copy URL as Quote, Reveal Tab, Archive Tabs Below, Cast…, Essential Keyboard Shortcuts and more",
        "Settings: Block cookie banners, website theme data, window dragging from the top of pages, sound effects, restore windows, Archive Little Windows after",
        "Keep Cra in the menu bar after ⌘Q (#231, Balajitechlabs)",
        "Mouse back/forward over the sidebar switch spaces (#233, Fred Blaise)",
        "Intel builds from source (#235, jerry699)",
      ],
      changed: [
        "Manifest V2 extensions such as uBlock Origin run again; localhost opens in Developer Mode (#228, Balajitechlabs)",
        "A Peek waits on its tab and comes back with it (#242, franvz9)",
        "Library ▸ Downloads lists running downloads (#245, franvz9)",
        "Picture in Picture: Arc’s top bar, scrim and size limits (#246, Wladimir)",
        "A hovered tab’s name runs up to its ✕ (#243, Wladimir)",
        "Live folder menus and emblems (#229, #234, Grigoriy)",
        "Toolbar right-hand spacing and the sidebar’s ⌘S slide as Arc’s (#88, Wladimir)",
        "CEF 156.0.26 (Chromium 156.0.8078.88), cef-156.0.26-codecs2",
      ],
      fixed: [
        "Clicks landed one bar low under Chrome’s debugging bar (#241, Benjamin Wood)",
        "A slept tab kept a white toolbar after waking (#237, Wladimir)",
        "A Chromium page played again within 2 s of a pause shows as playing",
        "Sidebar favorites showed their tooltips and previews through the open Library",
      ],
    },
  },
  {
    version: "0.1.34",
    date: "2026-11-07",
    title: "Arc’s dialog sheets, GitLab live folders, pinned splits by drop",
    summary:
      "Every confirmation in Cra is now Arc’s dialog card on a sheet, from Delete Space to permission prompts. Live Folders ▸ GitLab… adds a folder of your merge requests, a tab dropped on a pinned tab becomes a pinned split in its place, and the Site Control Center is there without any extensions. Quitting while an extension installs from the Web Store no longer crashes. Thank you, Grigoriy, for two pull requests, and Jake Allen, Wladimir, Balajitechlabs, franvz9 and Fred Blaise for the reports.",
    highlights: [
      {
        title: "Arc’s dialog sheets",
        body: "Confirmations, profile dialogs, permission prompts, the Open-application prompt and Cra’s own error messages are Arc’s dialog card, shown as a real sheet on the window as in Arc: the dark card, Arc’s buttons with their keys, Esc and Return, the hover, and a red Delete where something goes away. Measured against Arc’s Quit, Delete Space and Delete Live Folder sheets. Thank you, Grigoriy, for #224.",
        media: {
          src: "/releases/0.1.34/dialog-sheet.mp4",
          poster: "/releases/0.1.34/dialog-sheet.jpg",
          alt: "A right-click on the Studio space’s name opens its menu; Delete Space brings down Arc’s dark dialog card as a sheet on the window, “Delete your “Studio” Space?”, with Cancel (Esc) and a red Delete (Return); the pointer hovers Delete, then Cancel, and cancels",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "GitLab live folders",
        body: "Live Folders ▸ GitLab… in the sidebar’s menu asks for your GitLab’s address, or nothing for GitLab.com, and adds a live folder of your merge requests, built as Arc’s GitHub folder: the same folder menu, filters, hidden items and refresh. It signs in with the space’s profile, and you can add one per GitLab instance. Thank you, Grigoriy, for #223.",
        media: {
          src: "/releases/0.1.34/gitlab-folder.mp4",
          poster: "/releases/0.1.34/gitlab-folder.jpg",
          alt: "A right-click on the Studio space’s name opens its menu; Live Folders ▸ GitLab… brings up the “Add a GitLab Live Folder” sheet with an address field showing https://gitlab.com; Add Folder puts a Merge Requests live folder at the top of the space, which asks to sign back in to GitLab",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Drop a tab on a pinned tab for a pinned split",
        body: "Dropping a tab on a pinned tab in the sidebar now makes the split where the pinned tab was, with both tabs moved into it, as in Arc: a pinned split, no copies. A pinned tab dropped on a Today tab makes a Today split, and the split opens on the tab you dragged. Reported by Jake Allen in #180.",
        media: {
          src: "/releases/0.1.34/pinned-split.mp4",
          poster: "/releases/0.1.34/pinned-split.jpg",
          alt: "The Today tab Instrument Serif is dragged up the Studio sidebar and dropped on the pinned Hacker News tab; the row becomes a pinned split of Hacker News and Instrument Serif in Hacker News’s place, and the page opens split in two",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Site Control Center without extensions",
        body: "With no extension installed, the sliders button was missing from the sidebar’s URL field and the toolbar, so Share, Boost, Capture and the site’s settings were out of reach. As in Arc, it’s always there now. Reported by Balajitechlabs in #226.",
        media: {
          src: "/releases/0.1.34/site-controls.mp4",
          poster: "/releases/0.1.34/site-controls.jpg",
          alt: "With the toolbar hidden and no extensions installed, hovering the sidebar’s crabrowser.app field shows the link and sliders buttons; a click on the sliders opens the Site Control Center with Share, Copy Link, Capture and Boost, Extensions with its +, and the site’s settings",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Fixes",
        items: [
          "Quitting while an extension imported from another browser was installing from the Web Store crashed Cra on the way out; the install’s hidden page now closes with its profile (#227, franvz9 and Fred Blaise, with analysis from Wladimir).",
          "Tab sleeping says in its log why it passed a page over, counts a page asked again apart from a new one, and a page it put to sleep no longer records a history visit (#214, Wladimir).",
          "A WebKit video played again within two seconds of a pause shows as playing in the sidebar player.",
        ],
      },
    ],
    changes: {
      added: [
        "Live Folders ▸ GitLab…: GitLab live folders, one per instance (#223, Grigoriy)",
      ],
      changed: [
        "Every confirmation, profile dialog, permission prompt and error is Arc’s dialog card on a sheet (#224, Grigoriy)",
        "A tab dropped on a pinned tab makes a pinned split in its place (#180, Jake Allen)",
        "The Site Control Center’s sliders show without extensions (#226, Balajitechlabs)",
        "Tab sleeping logs why it passed a page over and counts retries apart (#214, Wladimir)",
        "CEF cef-156.0.15-codecs17",
      ],
      fixed: [
        "Quitting while an extension installs from the Web Store no longer crashes (#227, franvz9, Fred Blaise)",
        "A slept page’s load end no longer records a history visit (#214, Wladimir)",
        "A WebKit video played again within 2 s of a pause shows as playing in the sidebar player",
      ],
    },
  },
  {
    version: "0.1.33",
    date: "2026-11-06",
    title: "Blank Window, tabs you drag out, Arc’s right-click menu",
    summary:
      "⌃⌘N opens a Blank Window with a sidebar of its own, and a tab dragged out of the window opens in one, both as in Arc. A page’s right-click menu is now Chromium’s own with Arc’s items and extension icons, a link to Spotify or another app opens the app instead of a blank tab, and a space on Auto follows macOS between light and dark again. The page behind a Peek draws back as it fades, a Peek leaves the window its shadow and its edges, a closed folder opens on the first click, a collapsed pinned section keeps the last pinned tab in sight, and Settings ▸ Profiles shows the languages websites see. Thank you, MbpMelborp, yrshkd, Fred Blaise, quguai, neolytic, Wladimir and Grigoriy for the issues, and Grigoriy for four pull requests.",
    highlights: [
      {
        title: "Blank Window",
        body: "File ▸ Blank Window (⌃⌘N) opens a window with a sidebar of its own, “This Window”: no spaces, favorites or pinned tabs load in it, and its tabs show in no space. It comes back after a relaunch, and closing it closes its tabs, as in Arc. Hover its sidebar for “Move to…”, which sends its tabs to the top of a space’s Today in the main window. Asked for by MbpMelborp in #220.",
        media: {
          src: "/releases/0.1.33/blank-window.mp4",
          poster: "/releases/0.1.33/blank-window.jpg",
          alt: "⌃⌘N opens a light Blank Window over the Studio window, its sidebar reading This Window with only New Tab; en.wikipedia.org/wiki/Hiking is typed in its command bar and the page opens as its one tab",
          width: 1520,
          height: 988,
        },
      },
      {
        title: "Drag a tab out of the window",
        body: "Let go of a sidebar tab outside every Cra window and it moves into a new Blank Window, the size of the one it left and centred where you dropped it, with its page as it was. A tab dropped on another window’s sidebar moves there and opens. Asked for by MbpMelborp in #219.",
        media: {
          src: "/releases/0.1.33/tab-drag-out.mp4",
          poster: "/releases/0.1.33/tab-drag-out.jpg",
          alt: "The Instrument Serif tab is dragged from the Studio window’s sidebar out past the window’s left edge; let go there, it opens in a new Blank Window of the same size, its sidebar listing only that tab",
          width: 1520,
          height: 686,
        },
      },
      {
        title: "Arc’s right-click menu",
        body: "A page’s right-click menu is now Chromium’s own Mac menu, as in Chrome and Arc, so it has extension icons, Look Up, Writing Tools, Speech, Services and AutoFill. Its items are Arc’s: Open Link in Little Window where Arc has Little Arc, one Inspect on the element, Translate with Save As… and Print…, and Search Google for Image.",
        media: {
          src: "/releases/0.1.33/context-menu.mp4",
          poster: "/releases/0.1.33/context-menu.jpg",
          alt: "A right-click on the link Typographer (typewriter) on Wikipedia’s Typography article opens Cra’s menu with Arc’s items: Open Link in New Tab, Background Tab, New Window, Little Window and Incognito Window, Save Link As…, Copy Link Address, Copy, Copy Link to Highlight, Search Google, Inspect, Speech, Writing Tools and Services, highlighted one by one",
          width: 1520,
          height: 1030,
        },
      },
      {
        title: "Links to apps open the app",
        body: "Spotify’s “Open in Desktop app”, and any other link to an app that opens in a new tab or window, made a blank tab. As in Arc, it now asks “Open Spotify?” over the page and macOS opens the app, with no tab. Reported by yrshkd in #207.",
        media: {
          src: "/releases/0.1.33/app-link.mp4",
          poster: "/releases/0.1.33/app-link.jpg",
          alt: "On Spotify’s The Dark Side of the Moon album page the More button opens a menu; Open in Desktop app brings up an Open Spotify? sheet over the page with Cancel and Open Spotify, and no new tab appears",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Auto spaces follow macOS again",
        body: "Since 0.1.30, a space set to Auto with one colour was saved as a fixed light or dark look, so it stopped changing with macOS. Auto now always keeps a light and a dark half and switches with the system, one colour or two. The test for this is now locked, so a later change can’t rewrite it along with the behaviour. A space edited on 0.1.30–0.1.32 may be stuck: open its theme editor and pick Auto once more. Reported by neolytic in #155.",
        media: {
          src: "/releases/0.1.33/auto-theme.mp4",
          poster: "/releases/0.1.33/auto-theme.jpg",
          alt: "In the Studio space’s theme editor Auto is picked and then the green swatch; the sidebar turns light green, switches to its dark half when macOS goes dark, and back to light green when it goes light",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The page behind a Peek draws back",
        body: "Opening a Peek now draws the page behind it back a little as it fades, its margins widening while the sidebar stays still, and closing brings it back in one motion. With pages edge to edge it only fades. Thank you, Grigoriy, for #221.",
        media: {
          src: "/releases/0.1.33/peek-backdrop.mp4",
          poster: "/releases/0.1.33/peek-backdrop.jpg",
          alt: "A shift-click on the link legible in Wikipedia’s Typography article opens a Peek of the Legibility article while the page behind fades and draws back a little from the edges",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A Peek keeps the window’s shadow and edges",
        body: "With a Peek open, the browser window keeps its full shadow and coloured traffic lights, as in Arc, where the Peek is a card inside the window. Its edges stay with the window: a drag from them resizes it with the Peek open, and the card follows. Thank you, Grigoriy, for #222.",
        media: {
          src: "/releases/0.1.33/peek-resize.mp4",
          poster: "/releases/0.1.33/peek-resize.jpg",
          alt: "With a Peek of Legibility open, the window keeps its shadow and coloured traffic lights; a drag from the window’s right edge widens it and then narrows it, the Peek card following, without closing the Peek",
          width: 1520,
          height: 940,
        },
      },
      {
        title: "A closed folder opens on the first click",
        body: "A closed folder keeps its open tab in sight under it. Clicking that folder didn’t open it, as in Arc, so the rest of the folder was out of reach until the tab closed. A click now always opens it. Asked for by Grigoriy in #213.",
        media: {
          src: "/releases/0.1.33/folder-open.mp4",
          poster: "/releases/0.1.33/folder-open.jpg",
          alt: "In the Studio sidebar the Roadmap tab inside the Launch folder is selected; a click closes Launch, which keeps Roadmap in sight under it, and a second click on the closed folder opens it again",
          width: 540,
          height: 820,
          density: 1.5,
        },
      },
      {
        title: "Collapsed pinned tabs keep the last one in sight",
        body: "With the pinned section collapsed (a click on the space’s name), the open pinned tab’s row vanished the moment you picked a favorite. Like Arc, the window now keeps the last pinned tab you had in sight until you collapse the section again or close the tab.",
        media: {
          src: "/releases/0.1.33/pinned-peek.mp4",
          poster: "/releases/0.1.33/pinned-peek.jpg",
          alt: "A click on the Studio space name collapses its pinned tabs to the open one, Cra; picking the GitHub and then the Figma favorite keeps the Cra row in sight",
          width: 540,
          height: 820,
          density: 1.5,
        },
      },
      {
        title: "Website languages per profile",
        body: "Settings ▸ Profiles has a Languages card: the languages websites show their pages in for each profile, most wanted first, and Change… opens Chromium’s language settings for that profile. The command bar has Language Settings. Cra itself stays in English. Asked for by quguai in #209.",
        media: {
          src: "/releases/0.1.33/profile-languages.png",
          alt: "Settings ▸ Profiles with a Languages card under Downloads: the Default profile lists English (United Kingdom), English (United States), English, with a Change… button",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Fixes",
        items: [
          "Tabs on one host, such as AWS consoles or localhost apps, keep their own favicons (#211, Fred Blaise).",
          "Shortcuts follow the keyboard layout, so ⌘- zooms out on Turkish Q (#212, yrshkd).",
          "A middle click in a split pane no longer closes a tab (#208, yrshkd).",
          "Arc’s GitHub live folder imports as a live folder that refreshes (#215, Fred Blaise).",
          "A GitHub live folder signed out by single sign-on says so instead of emptying.",
          "A download an extension’s popup starts now saves (#218, Wladimir).",
          "An extension popup’s close button closes it (#216, Grigoriy).",
          "An extension imported from another browser keeps its files until its Web Store copy is in place (#217, Grigoriy).",
          "An Arc sidebar that lists an item twice imports instead of crashing.",
          "Cra writes nothing to a site’s DevTools console.",
        ],
      },
    ],
    changes: {
      added: [
        "Blank Window (⌃⌘N), with Move to… (#220, MbpMelborp)",
        "A tab dragged out of the window opens in a Blank Window (#219, MbpMelborp)",
        "A Languages card in Settings ▸ Profiles and Language Settings in the command bar (#209, quguai)",
      ],
      changed: [
        "A page’s right-click menu is Chromium’s own with Arc’s items and extension icons",
        "A link to another app opens the app after asking, not a blank tab (#207, yrshkd)",
        "The page behind a Peek draws back as it fades (#221, Grigoriy)",
        "A Peek keeps the window’s shadow, traffic lights and resizable edges (#222, Grigoriy)",
        "A click opens a closed folder that keeps its open tab in sight (#213, Grigoriy)",
        "A collapsed pinned section keeps the last pinned tab in sight",
        "CEF cef-156.0.15-codecs16",
      ],
      fixed: [
        "A space on Auto follows macOS with one colour again (#155, neolytic)",
        "Tabs on one host keep their own favicons (#211, Fred Blaise)",
        "Shortcuts follow the keyboard layout (#212, yrshkd)",
        "A middle click on a page never closes a tab (#208, yrshkd)",
        "Arc’s GitHub live folder imports as a live folder (#215, Fred Blaise)",
        "A GitHub live folder signed out by SSO says so",
        "A download from an extension’s popup saves (#218, Wladimir)",
        "An extension popup’s close button closes it (#216, Grigoriy)",
        "Imported extension files stay until the store copy is verified (#217, Grigoriy)",
        "An Arc sidebar that lists an item twice imports",
        "Cra writes nothing to a site’s DevTools console",
      ],
    },
  },
  {
    version: "0.1.32",
    date: "2026-11-06",
    title: "Peek grows out of the link, a download folder per profile, Meet’s picture-in-picture",
    summary:
      "Peek now grows out of the link you clicked and closes back into it, and a new-tab link inside a Peek opens a tab in your space, both as in Arc. Tab on the empty command bar lists Arc’s actions, each profile picks its own download folder, a tab dropped on a pinned tab makes a split, and Edit Space… gets Arc’s icon picker. Leaving a Google Meet call opens its picture-in-picture window, Picture in Picture stays over other apps’ full-screen windows, and background tabs hand back about 40 % of their GPU memory. Thank you, franvz9, Balajitechlabs, yrshkd, Wladimir, Lee Crawfurd, Matteo Cultrera and sashkohristov for the issues, and Quinn Battersby and Daddio for the pull requests.",
    highlights: [
      {
        title: "Peek grows out of the link",
        body: "Arc’s Peek starts as a picture of the link you clicked, grows into the card while that picture fades, and on close shrinks back into the link. Cra’s card grew out of the whole page. It now plays Arc’s motion, measured frame by frame on Arc: the card’s centre and width ease out, its height trails, the buttons ride the corner, and closing goes back to wherever the link is now. Reported by franvz9 in #204.",
        media: {
          src: "/releases/0.1.32/peek-from-link.mp4",
          poster: "/releases/0.1.32/peek-from-link.jpg",
          alt: "On Wikipedia’s Typography article a shift-click on the small link “legible” grows a picture of the link into a Peek card of the Legibility article; Escape shrinks the card back into the link",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Links in a Peek open in your space",
        body: "A link that opens a new tab, clicked inside a Peek, opened yet another Little Window. As in Arc, the Peek now closes and the link opens as a selected tab in Today, right below the tab the Peek came from. ⌘-click makes a background tab and keeps the Peek open. Reported by franvz9 in #202.",
        media: {
          src: "/releases/0.1.32/peek-links.mp4",
          poster: "/releases/0.1.32/peek-links.jpg",
          alt: "In the Personal space a shift-click on Zealand in the Copenhagen article opens a Peek; clicking Greenland inside it, a link that opens a new tab, closes the Peek and adds Greenland as a selected tab right below Copenhagen in Today",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Tab in the command bar lists actions",
        body: "In Arc, ⌘T then Tab puts an Actions pill in front of the field and lists the browser’s actions with their shortcuts. Cra swallowed that Tab. Now Tab on the empty bar enters Actions: commands, space switches and moves, the ones you use most first; typing narrows them, and Backspace or Escape leaves. Reported by Balajitechlabs in #195.",
        media: {
          src: "/releases/0.1.32/command-bar-actions.mp4",
          poster: "/releases/0.1.32/command-bar-actions.jpg",
          alt: "⌘T opens the command bar; Tab puts an Actions pill before the field and lists New Incognito Window, New Little Window, Restore Last Closed Tab and more with their shortcuts; typing spl narrows it to Add Split View and the other split actions",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A download folder per profile",
        body: "Settings ▸ Profiles has Arc’s Download location: a Downloads card with one picker per profile, set to a folder, or to Ask Where to Save so every download asks first, in a sheet on Cra’s window. Cancelling the sheet cancels the download, and the Library’s Open Downloads Folder opens the window’s profile folder. Asked for by yrshkd in #190.",
        media: {
          src: "/releases/0.1.32/download-location.mp4",
          poster: "/releases/0.1.32/download-location.jpg",
          alt: "Settings ▸ Profiles shows a Downloads card; the Default profile’s Download location picker opens with Downloads, Ask Where to Save Each File and Other…, and Ask Where to Save Each File is chosen",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Drop a tab on a pinned tab for a split",
        body: "Arc makes a split wherever the tab you drop onto sits, and has no drop that makes a folder. A tab dropped on a pinned tab now offers the same split as one dropped on a Today tab: the pinned tab stays pinned and the split opens in Today with a copy of it. Cra’s own New Folder drop is gone; New Folder with N Items stays on the menu for a selection. Reported by yrshkd in #191.",
        media: {
          src: "/releases/0.1.32/pinned-split-drop.mp4",
          poster: "/releases/0.1.32/pinned-split-drop.jpg",
          alt: "In the Personal space the Yr tab is dragged from Today onto the pinned Hacker News tab; the row shows a split preview, and on release a Yr and Hacker News split appears in Today while Hacker News stays pinned",
          width: 520,
          height: 700,
          density: 1.5,
        },
      },
      {
        title: "The colour editor answers the pointer",
        body: "In the space colour editor the swatches and the pad’s knobs grow a little under the pointer and shrink while pressed, the arrows and buttons brighten, and the pointer turns into a hand over the knobs, as in Arc. Reported by Wladimir in #189.",
        media: {
          src: "/releases/0.1.32/colour-editor-hover.mp4",
          poster: "/releases/0.1.32/colour-editor-hover.jpg",
          alt: "In Edit Space the pointer runs along the row of colour swatches, each one growing as it passes; a press on the green one shrinks it and turns the space green, then a knob on the colour pad is dragged",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Back to Pinned URL slides in",
        body: "On a pinned tab that has moved away from its URL, hovering the icon now slides the title up while “Back to Pinned URL” fades in under it, and back out the same way, as in Arc, instead of swapping in one frame. Reported by Wladimir in #189.",
        media: {
          src: "/releases/0.1.32/pinned-url-slide.mp4",
          poster: "/releases/0.1.32/pinned-url-slide.jpg",
          alt: "The pinned Cra tab now shows Wikipedia; as the pointer reaches its icon the title slides up and Back to Pinned URL fades in under it, then slides away when the pointer leaves",
          width: 520,
          height: 560,
          density: 1.5,
        },
      },
      {
        title: "Edit Space… keeps the icon",
        body: "Saving Edit Space… on an imported space put a 🌱 on top of its symbol. The sheet now keeps the icon as it is, and an icon well beside the name opens Arc’s icon picker, with emoji, symbols and Remove Icon. Spaces the bug already stacked are repaired when Cra loads them. Reported by franvz9 in #205.",
        media: {
          src: "/releases/0.1.32/space-icon-picker.mp4",
          poster: "/releases/0.1.32/space-icon-picker.jpg",
          alt: "Edit Space opens for Studio; a click on the icon well beside the name opens a picker with Emoji and Icon tabs, the Icon tab shows symbols, the palette symbol is picked and saved, and the Studio header shows it",
          width: 1520,
          height: 968,
        },
      },
      {
        // no clip: needs a signed-in Google Meet call, which the demo profile can't film
        title: "Meet’s automatic picture-in-picture",
        body: "Leaving a Google Meet call’s tab now opens Meet’s own picture-in-picture window of the call, and coming back closes it, the way Arc and Chrome do it, with Chrome’s one-time question per site. Tabs using the camera or microphone now show the red recording dot in the sidebar, tab sleeping leaves them alone, and the sidebar player’s track buttons work on a page’s first load. Reported by Matteo Cultrera in #198.",
      },
      {
        // no clip: shows only over another app's full-screen Space, outside an app-only recording
        title: "Picture in Picture over full-screen apps",
        body: "A Picture in Picture window went missing when another app was full screen. Like Arc’s, it now stays on top there too, and a click on its controls no longer pulls Cra forward. Reported by sashkohristov in #206.",
      },
      {
        title: "Capture scrolls",
        body: "Capture now lets the page scroll under it, as Arc’s does: the wheel goes to the page and the picture follows, so you can bring the part you want into view before you drag. Reported by Balajitechlabs in #195.",
        media: {
          src: "/releases/0.1.32/capture-scroll.mp4",
          poster: "/releases/0.1.32/capture-scroll.jpg",
          alt: "Capture dims Wikipedia’s Typography article with “Click or drag to capture a portion of this page”; two fingers scroll the article down and back up while Capture stays on",
          width: 1520,
          height: 968,
        },
      },
      {
        // no clip: the Little Window looks the same; what changed is that ⌥⌘N works while another app is in front
        title: "Little Window from any app",
        body: "⌥⌘N opens a Little Window from every app, full-screen ones too, as Arc’s “Open Little Arc when I press ⌥⌘N”, with a switch in Settings ▸ Tabs ▸ Links. A Peek’s Back, Forward and Refresh and the Little Window’s strip now work after a click in the page, where they did nothing before. Reported by Balajitechlabs in #195.",
      },
      {
        title: "Background tabs give back their GPU memory",
        body: "Every tab Cra had shown kept about 15 MB in the GPU process for its last frame. Background tabs now hand their tiles back as Chrome’s do: with 20 visited tabs the GPU process went from 386 MB to about 235 MB, and switching back to a tab still shows it straight away. Reported by Balajitechlabs in #195.",
      },
      {
        title: "Web Store extensions stay on",
        body: "Extensions copied in from Arc or Chrome could turn off after a reload with “cannot verify the source”. They now become the Chrome Web Store’s own installs on a profile’s first page load, so they update from the store and stay on; one the store won’t take keeps loading from its folder. The store’s install download no longer lands in Downloads. Reported by franvz9 in #203.",
      },
      {
        title: "Fixes",
        items: [
          "⇧⌘C copies the URL before the page sees it, so Google Docs no longer takes it for word count (#194, Lee Crawfurd).",
          "⇧⌘V pastes and matches style in pages (#192, yrshkd).",
          "A Today tab’s ✕ no longer disappears as the pointer reaches it (#196, Lee Crawfurd).",
          "The sidebar keeps its active look through a full-screen Space switch and builds its blur like AppKit’s (#156, Wladimir).",
          "Windows reopen on their own display with the last resize kept at quit (#201, Quinn Battersby).",
          "Tidy Downloads’ card keeps its strike inside and its blue readable on a dark space (#197, Quinn Battersby).",
          "Settings shows extensions’ translated descriptions instead of __MSG_ keys (#200, Daddio).",
        ],
      },
    ],
    changes: {
      added: [
        "Download location per profile: a folder or Ask Where to Save, in Settings ▸ Profiles (#190, yrshkd)",
        "Tab on the empty command bar lists actions, as Arc’s (#195, Balajitechlabs)",
        "⌥⌘N opens a Little Window from any app, with a switch in Settings ▸ Tabs (#195, Balajitechlabs)",
        "Leaving a Google Meet call opens its picture-in-picture window (#198, Matteo Cultrera)",
        "A red recording dot on tabs that use the camera or microphone (#198)",
        "Arc’s icon picker in Edit Space… (#205, franvz9)",
      ],
      changed: [
        "Peek grows out of the clicked link and closes back into it (#204, franvz9)",
        "A new-tab link inside a Peek opens a tab in the space (#202, franvz9)",
        "A tab dropped on a pinned tab offers a split view instead of a folder (#191, yrshkd)",
        "The colour editor’s swatches and knobs react to the pointer; Back to Pinned URL slides in (#189, Wladimir)",
        "Capture lets the page scroll (#195, Balajitechlabs)",
        "Background tabs give their GPU memory back, about 40 % less with 20 tabs (#195, Balajitechlabs)",
        "Imported Web Store extensions become the store’s own installs (#203, franvz9)",
        "The sidebar’s blur is built like AppKit’s (#156, Wladimir)",
      ],
      fixed: [
        "Picture in Picture stays over other apps’ full-screen windows (#206, sashkohristov)",
        "Peek and Little Window bar buttons work after a click in the page (#195, Balajitechlabs)",
        "Edit Space… no longer stacks 🌱 on a space’s symbol (#205, franvz9)",
        "Extensions no longer turn off after a reload with “cannot verify the source” (#203, franvz9)",
        "⇧⌘C copies the URL in Google Docs (#194, Lee Crawfurd)",
        "⇧⌘V pastes and matches style in pages (#192, yrshkd)",
        "A Today tab’s close button keeps its hover (#196, Lee Crawfurd)",
        "The sidebar keeps its active look through a full-screen Space switch (#156, Wladimir)",
        "Windows reopen on their own display, with the last resize kept at quit (#201, Quinn Battersby)",
        "Tidy Downloads’ card: the strike stays inside and the blue reads on a dark space (#197, Quinn Battersby)",
        "Settings shows extensions’ translated descriptions (#200, Daddio)",
      ],
    },
  },
  {
    version: "0.1.31",
    date: "2026-11-05",
    title: "Spotify and Netflix play, Tidy Tabs on your Mac, extension side panels",
    summary:
      "Spotify, Netflix, Disney+, Prime Video and the other big services now play: their pages open in Safari’s engine inside Cra, where Apple’s FairPlay plays them. Arc Max’s Tidy Tabs, Tidy Tab Titles and Tidy Downloads arrive on your Mac’s own Apple Intelligence, with nothing sent anywhere. MetaMask opens its wallet in a side panel beside the page, links can open in background tabs, and a split view takes a name. Thank you, gritsp and DaddioTime for #66, Quinn Battersby, Wladimir and Balajitechlabs for the issues, Jake Allen for the pull request, and Michal Sambora for the report on X.",
    highlights: [
      {
        title: "Spotify, Netflix and Disney+ play",
        body: "Their licence servers refuse Chromium browsers without Google’s paid Verified Media Path certificate, which is why Disney+ showed error 83 and Spotify skipped tracks. Their players now open in Safari’s engine inside Cra, where Apple’s FairPlay plays them, in your tab, split view, Little Window or Picture in Picture. More than twenty services are listed, Prime Video and Amazon Music on Amazon’s stores among them; any other site that asks for DRM gets a Safari’s Engine switch in its Site Control Center. The first time a service plays, a note says so, and Why? shows what differs there: you sign in once more, and extensions don’t run. Reported by gritsp in #66, with Prime Video from DaddioTime.",
        media: {
          src: "/releases/0.1.31/protected-media.mp4",
          poster: "/releases/0.1.31/protected-media.jpg",
          alt: "In the Studio space a click on the Spotify favorite opens open.spotify.com; a note slides in at the top right saying Spotify plays with Safari’s engine, and Why? opens the Site Control Center with a Protected Media card listing what that means and a Safari’s Engine switch",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Tidy Tabs, on your Mac’s Apple Intelligence",
        body: "Hover the Today divider once Today holds six tabs and Arc’s Tidy appears beside Clear. A click asks the Mac’s own model to sort the loose tabs: the line squiggles and the broom sweeps, then the tabs slide under named groups. ⌘Z undoes it. It runs on the Mac, nothing is sent anywhere, and it shows only with Apple Intelligence on; Settings ▸ Max, laid out like Arc’s, turns it and the two below on and off. Every tab also gets Arc’s tidy titles for 52 sites, so “Jupiter - Wikipedia” reads “Jupiter”.",
        media: {
          src: "/releases/0.1.31/tidy-tabs.mp4",
          poster: "/releases/0.1.31/tidy-tabs.jpg",
          alt: "Today holds nine tabs: Jupiter, Saturn, Mars, two Google Fonts pages, SwiftUI, Swift.org and more. Hovering the divider shows Tidy beside Clear; a click and the tabs slide under Planets, Fonts and Swift headers",
          width: 520,
          height: 860,
          density: 1.5,
        },
      },
      {
        title: "Tidy Tab Titles",
        body: "Turn it on in Settings ▸ Max and a tab you pin gets a short name from the Mac’s model, played the way Arc plays it: a soft sweep turns the old title into the new one, sparkles cross the row, and “Double-click to rename” shows under it for a moment. Reset Name and Icon puts the page title back.",
        media: {
          src: "/releases/0.1.31/tidy-titles.mp4",
          poster: "/releases/0.1.31/tidy-titles.jpg",
          alt: "The Swift.org documentation tab is pinned and lands under Reading list with its long page title; a sweep with sparkles turns its title into Swift Docs, with Double-click to rename under it",
          width: 520,
          height: 720,
          density: 1.5,
        },
      },
      {
        title: "Tidy Downloads",
        body: "With Tidy Downloads on, a finished download gets a readable name from its file name, the page and the site, and Arc’s card springs out of the download bin to say so: the new name, the old one struck through, ↶ to put it back and ✕. It stays while the pointer is on it; a click shows the file in Finder.",
        media: {
          src: "/releases/0.1.31/tidy-downloads.mp4",
          poster: "/releases/0.1.31/tidy-downloads.jpg",
          alt: "A download of GitHub’s Spoon-Knife repository finishes and a card springs out of the download bin at the sidebar’s foot: Download renamed to: Spoon Knife Demo.zip, with Spoon-Knife-main.zip struck through, and undo and close buttons",
          width: 520,
          height: 760,
          density: 1.5,
        },
      },
      {
        title: "Extension side panels",
        body: "MetaMask’s toolbar button did nothing, in Cra as in Arc: MetaMask opens in Chrome’s side panel, which Cra never showed. Side panels now open in a card to the right of the page, one per window, kept across tab switches and resizable, with the extension’s icon, name and a close button. A split’s panes keep their room; a window too narrow for both hides the panel until it is wide enough. Reported by Michal Sambora on X.",
      },
      {
        title: "Links in background tabs",
        body: "Settings ▸ Tabs ▸ “Open links in new tabs in the background”, off by default as in Arc. With it on, a page’s Open Link in New Tab leaves you on the page, scroll and focus kept, and the menu’s second item becomes Open Link in Foreground Tab. ⌘-click and ⇧⌘-click keep their meaning. Asked for by Quinn Battersby in #183.",
        media: {
          src: "/releases/0.1.31/background-links.mp4",
          poster: "/releases/0.1.31/background-links.jpg",
          alt: "On Wikipedia’s Typography article, a right-click on a link offers Open Link in New Tab and Open Link in Foreground Tab; choosing the first adds Typesetting to Today while the article stays in front, and a second link adds Writing the same way",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Name a split view",
        body: "Rename… on a split edits its name in the row, as in Arc: a renamed split shows a pane count and the name, Reset Name and Icon puts the panes back, and an open renamed split in Today has one ✕. Thank you, Jake Allen, for the pull request (#179).",
      },
      {
        title: "Developer Mode and Little Windows where you expect them",
        body: "Developer Mode now shows its bar with the toolbar hidden, Cra’s default, as Arc does (#185). A link from an app that is full screen opens the Little Window over that app, as Little Arc does, instead of switching to the desktop (#186). Both reported by Balajitechlabs.",
      },
      {
        title: "Fixes",
        items: [
          "The command bar follows macOS’s light or dark again, as Arc’s does: dark over a light space on a dark Mac (#187, Wladimir).",
          "A tab closed with DevTools open no longer leaves its page on screen when the page asks “Leave site?”.",
          "Picture in Picture glides under two fingers instead of stepping, and the pointer rides along.",
          "A collapsed space header keeps its icon.",
          "Check for Updates… is a command.",
          "Dark-theme folders get back Cra’s earlier colour, now opaque.",
          "The empty favorites card shows its top edge.",
        ],
      },
    ],
    changes: {
      added: [
        "Spotify, Netflix, Disney+, Prime Video, Max, Hulu, Apple TV, Apple Music and other DRM services open in Safari’s engine and play with FairPlay (#66, gritsp, DaddioTime)",
        "A Safari’s Engine switch in the Site Control Center for any site that asks for DRM",
        "Tidy Tabs, Tidy Tab Titles and Tidy Downloads on the Mac’s Apple Intelligence, in Settings ▸ Max",
        "Arc’s tidy titles for 52 sites on every tab",
        "Extension side panels: MetaMask’s button opens its wallet beside the page (Michal Sambora)",
        "Open links in new tabs in the background, in Settings ▸ Tabs (#183, Quinn Battersby)",
        "Rename a split view; the row shows a pane count and the name (#179, Jake Allen)",
        "Check for Updates… in the command bar and Shortcuts settings",
      ],
      changed: [
        "The command bar follows macOS’s light or dark, as Arc’s (#187, Wladimir)",
        "Developer Mode shows its bar with the toolbar hidden (#185, Balajitechlabs)",
        "Little Windows open over another app’s full-screen window (#186, Balajitechlabs)",
        "Picture in Picture follows two fingers smoothly and keeps the pointer on it",
        "A collapsed space header keeps its icon and shows the chevron on hover",
        "Dark-theme folders keep Cra’s earlier colour, now opaque",
      ],
      fixed: [
        "A tab closed with DevTools open closes its page even when the page asks “Leave site?”",
        "The empty favorites card shows its top dashed edge",
        "CraCore’s tests compile with Xcode 27.2 (#179, Jake Allen)",
      ],
    },
  },
  {
    version: "0.1.30",
    date: "2026-11-04",
    title: "Capture like Arc, favorites you drag into place, Arc’s colour picker",
    summary:
      "⇧⌘2 now opens Arc’s Capture: click an element or drag a region, then copy, save or send it. Favorites move aside live as you drag one, the space colour editor uses Arc’s own presets everywhere, and a split’s focused pane gets Arc’s ring and full bar. Little Windows keep the sign-ins of the profile they show, and tabs use 37 % less memory at 20 tabs. Thank you, Anoninz, Wladimir, Vidhanth and yrshkd for the issues, and Haseeb Rizvi, Marc-André Julien and Abhi Kanani for the reports on X.",
    highlights: [
      {
        title: "Capture, as in Arc",
        body: "⇧⌘2, or the camera in the Site Control Center, greys the page and rings the element under the pointer. Click to take that element or drag to take a region, then Copy, Save…, Send via iMessage… or Retake from the menu beside it; ⌘C and ⌘S work too, and Esc leaves. Asked for by Haseeb Rizvi on X.",
        media: {
          src: "/releases/0.1.30/capture.mp4",
          poster: "/releases/0.1.30/capture.jpg",
          alt: "On crabrowser.app ⇧⌘2 greys the page and shows Click or drag to capture a portion of this page; the ring follows the pointer onto the window picture in the page, then a drag across it keeps that region in colour and a menu with Copy, Save…, Send via iMessage… and Retake opens beside it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Drag favorites into place",
        body: "Drag a favorite and the others slide aside to open a slot under the pointer; let go and it lands there, across rows too. A tab dragged in from the list opens a slot the same way, and a new row when it needs one. Reported by yrshkd in #176.",
        media: {
          src: "/releases/0.1.30/favorites-reorder.mp4",
          poster: "/releases/0.1.30/favorites-reorder.jpg",
          alt: "In the Studio favorites grid the GitHub tile is picked up; Figma, Linear and Notion close up behind it, and as it moves down to the second row the tiles slide aside to open a slot, where it lands",
          width: 512,
          height: 316,
          density: 1.5,
        },
      },
      {
        title: "Arc’s colour picker, everywhere",
        body: "Edit Space shows the same editor as Edit Theme Color…, with Arc’s own preset colours on five pages, one to three colours, Auto, Light or Dark, the grain and the intensity. A new space starts on one colour. Every change shows in the sidebar at once and is written when you save; Cancel puts the old colours back. Planned with Wladimir in #170.",
        media: {
          src: "/releases/0.1.30/space-colour.mp4",
          poster: "/releases/0.1.30/space-colour.jpg",
          alt: "The Edit Space sheet for Studio: a click on a red preset turns the whole sidebar and the preview card red, a blue preset turns them blue, and + adds a second colour to the pad",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Split panes like Arc’s",
        body: "The focused pane of a split carries ← → ↻, the address, its pinned extensions, the Site Control Center and the split options, inside Arc’s ring; the others show their full bar while the pointer is over it. A narrow pane drops its controls in Arc’s order, the bars stay with the toolbar hidden, and the panes cast Arc’s shadow. Reported by Wladimir in #178.",
        media: {
          src: "/releases/0.1.30/split-focus.mp4",
          poster: "/releases/0.1.30/split-focus.jpg",
          alt: "A split of a Wikipedia page and Linear’s changelog: clicking into each pane in turn moves a thin ring to it and gives its bar the reload button",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Little Windows keep their sign-ins",
        body: "A Little Window opens in the profile of the space you used last and keeps it, with that profile’s sign-ins, as Little Arc does. Once you have more than one profile, its address shows the profile; click it to load the page in another one. A Peek uses its tab’s profile, and links from a Little Window stay in its profile. Reported by Anoninz in #172.",
        media: {
          src: "/releases/0.1.30/little-window-profile.png",
          alt: "A Little Window on Wikipedia’s Web browser article; in its address pill a Work chip with the profile smiley and a chevron, and on the right Open in Studio ⌘O",
          width: 1520,
          height: 1014,
        },
      },
      {
        title: "37 % less memory at 20 tabs",
        body: "Every tab used to preload a hidden address-bar popup from Chrome that Cra never shows. It’s gone: 20 tabs went from about 2 GB to 1.3 GB on the same pages, and the graphics process from 872 to 377 MB. Extension popups still open as before.",
      },
      {
        title: "Menus that follow macOS",
        body: "Right-click menus, sheets, alerts, popovers and the Site Control Center now follow macOS’s light or dark, as Arc’s do, instead of turning white over a light space on a dark Mac. A one-colour theme keeps its look when macOS switches. Reported by Wladimir in #171.",
      },
      {
        title: "Pinned extensions that leave room for the address",
        body: "With the toolbar hidden, pinned extensions stay in the sidebar’s address while it still has room, and move to their own row of tiles above the favorites when there are more, as in Arc. With the toolbar on, a narrow window hides pins from the front until the address fits. Reported by Marc-André Julien on X.",
      },
      {
        title: "Your keyboard and your language",
        body: "Shortcuts turned on in macOS’s Keyboard settings, such as ⌘Space to switch input sources, now work while a page has focus (#174). Cra’s Chromium takes your macOS language the way Chrome and Arc do, so speech without a set language gets a matching voice (#167). Both reported by Anoninz.",
      },
      {
        title: "For tools and contributors",
        body: "cra://open takes space=<id>, so a browser picker can send a link to a given space and its profile, in a Little Window too (#168, Vidhanth). The repository has a justfile: `just` lists every development script, one recipe each (#169, Wladimir).",
      },
      {
        title: "Fixes from your reports",
        items: [
          "Shift + wheel pages spaces the same way as Arc with natural scrolling on (#93, Anoninz).",
          "Restoring a window from the Dock no longer flashes the sidebar matte or sharp before it lands (#156, Wladimir).",
          "The command bar follows the space’s light or dark and keeps its glow on the bar near the top of the screen (Abhi Kanani on X).",
          "Open folders on dark themes are opaque like Arc’s (Abhi Kanani on X).",
          "Picture in Picture can be thrown into a corner with two fingers (Abhi Kanani on X).",
          "A split of a pinned tab playing a video puts that tab to sleep instead of into Picture in Picture (Abhi Kanani on X).",
        ],
      },
    ],
    changes: {
      added: [
        "Capture: ⇧⌘2 or the Site Control Center’s camera, click an element or drag a region, then copy, save or send it (Haseeb Rizvi)",
        "A profile chip in a Little Window’s address to show and change its profile (#172, Anoninz)",
        "cra://open?space=<id> opens a link in that space, and little=1 in its profile (#168, Vidhanth)",
        "Two fingers throw Picture in Picture into a screen corner (Abhi Kanani)",
        "A justfile with one recipe per development script (#169, Wladimir)",
      ],
      changed: [
        "Favorites reorder by dragging, with the tiles moving aside live (#176, yrshkd)",
        "Edit Space uses Arc’s colour editor and presets; a new space starts on one colour; changes preview live and are written on Save (#170, Wladimir)",
        "Split panes: the focused pane has the full bar and Arc’s ring, the others show it on hover, bars stay with the toolbar hidden, panes cast Arc’s shadow (#178, Wladimir)",
        "Little Windows open in the profile of the space used last and keep it; Peeks use their tab’s profile (#172, Anoninz)",
        "Menus, sheets, alerts, popovers and the Site Control Center follow macOS’s appearance (#171, Wladimir)",
        "Pinned extensions move to a row above the favorites when the sidebar’s address runs out of room (Marc-André Julien)",
        "Chromium’s language follows macOS (#167, Anoninz)",
        "The command bar follows the space’s light or dark (Abhi Kanani)",
        "Folders take Arc’s opaque palette tones on dark themes (Abhi Kanani)",
        "A split of a pinned tab playing a video puts the pinned tab to sleep (Abhi Kanani)",
        "Tabs no longer preload Chrome’s hidden address-bar popup: 37 % less memory at 20 tabs",
      ],
      fixed: [
        "macOS keyboard shortcuts such as ⌘Space work while a page has focus (#174, Anoninz)",
        "Shift + wheel pages spaces the right way with natural scrolling (#93, Anoninz)",
        "No matte or sharp sidebar flash while a window comes back from the Dock (#156, Wladimir)",
        "The command bar’s glow stays on the bar near the top of the screen (Abhi Kanani)",
      ],
    },
  },
  {
    version: "0.1.29",
    date: "2026-11-04",
    title: "Peek like Arc’s, space themes with a light and a dark half, Arc’s space tooltip",
    summary:
      "Peek is now Arc’s card, with its own bar and Close, Expand and Add To Split beside it, and it moves the way Arc’s does. Spaces on Auto get a light and a dark half that follow macOS, favorites can be shared by every space on a profile, and a space can change profile the way Arc does it. Thank you, Wladimir and neolytic for the issues, and Abhi Kanani for the reports on X.",
    highlights: [
      {
        title: "Peek, built like Arc’s",
        body: "Shift-click a link, or click a link to another site in a pinned tab or favorite, and it opens in a card over the page: its own bar with back, forward and the address, and Close, Expand and Add To Split beside it. The page behind dims, and the card grows in and out on Arc’s own curves. Links inside the Peek stay in it, ⇧⌘T brings back a Peek you just closed, and Add To Split from a pinned tab makes a new split in Today and leaves the pinned tab where it is. Reported by Abhi Kanani on X.",
        media: {
          src: "/releases/0.1.29/peek.mp4",
          poster: "/releases/0.1.29/peek.jpg",
          alt: "In the Studio space a Shift-click on Features in crabrowser.app’s menu opens the page in a card over the dimmed page: it grows in from the whole page area, with its own bar and Close, Expand and Add To Split buttons beside it; ⌘W sends it back out",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Space themes with a light and a dark half",
        body: "A space set to Auto has a light half and a dark half and shows the one macOS asks for, switching live, as Arc’s Auto themes do. An Arc import keeps both halves, and Dark gives a dark tint of your colours instead of the raw colour. Asked for by neolytic in #155.",
        media: {
          src: "/releases/0.1.29/theme-halves.mp4",
          poster: "/releases/0.1.29/theme-halves.jpg",
          alt: "The Studio space is on Auto: its sidebar shows the dark half, navy, and when macOS switches to light it turns to the light half, lavender to pink, while the page stays as it is",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s space tooltip",
        body: "Hover a space in the dock to see its profile and its ⌃ shortcut, in the space’s own colours. Every tooltip in a window now takes the focused space’s tones. Reported by Wladimir in #152.",
        media: {
          src: "/releases/0.1.29/space-tooltip.mp4",
          poster: "/releases/0.1.29/space-tooltip.jpg",
          alt: "The pointer moves along the space dock at the bottom of the sidebar; above each icon a tooltip shows the space’s name, a Default profile pill with Arc’s smiley, and its ⌃ shortcut, in the space’s own colours",
          width: 600,
          height: 480,
          density: 1.5,
        },
      },
      {
        title: "Drag to add Favorites",
        body: "A space with no favorites shows Arc’s card where the tiles go. Drop a tab on it and it becomes the first favorite; the ✕ hides the card for that space. Reported by Wladimir in #157.",
        media: {
          src: "/releases/0.1.29/drag-to-favorites.mp4",
          poster: "/releases/0.1.29/drag-to-favorites.jpg",
          alt: "The Weekend space has no favorites, so a dashed card reads Drag to add Favorites; the Faroe Islands tab is dragged from Today onto it and becomes the first favorite in its place",
          width: 600,
          height: 640,
          density: 1.5,
        },
      },
      {
        title: "Favorites shared by a profile",
        body: "Settings ▸ Tabs ▸ Spaces ▸ Share Favorites across Spaces with the same profile gives every space on a profile one list of favorites, exactly as Arc keeps them. It’s off by default, so favorites stay per space until you turn it on. Asked for by neolytic in #154.",
      },
      {
        title: "Profiles the way Arc does them",
        body: "A space’s sign-ins belong to its profile, as in Arc. New Space now starts on the profile of the space you’re in, Spaces ▸ Change Profile moves a space to another profile, and a new profile asks “Which Spaces should use this Profile?”.",
        media: {
          src: "/releases/0.1.29/change-profile.png",
          alt: "The Change Studio’s Profile dialog over the window: the space’s icon with a profile badge, a note that each profile has different browser data, a Default profile pill, and Cancel and Change Profile buttons",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A Share button on the copy toast",
        body: "“Copied Current URL” has Arc’s Share button, in windows and Little Windows, and ⇧⌘C in a Little Window now shows the toast too. Reported by Abhi Kanani on X.",
        media: {
          src: "/releases/0.1.29/copy-share.mp4",
          poster: "/releases/0.1.29/copy-share.jpg",
          alt: "⇧⌘C on a Wikipedia page: a green Copied Current URL toast appears at the top right of the page with a Share button at its end",
          width: 1100,
          height: 420,
        },
      },
      {
        title: "Tab sleeping you can tune",
        body: "Settings ▸ Tabs ▸ Tab Cleanup has “Force tabs out of memory after:” (on at 4 hours, as before) and “Force tabs out of memory when the Mac is short of memory” (off). A sleeping tab now keeps its history and scroll position, and a tab in a call stays awake. Designed with Wladimir in #153.",
      },
      {
        title: "Fixes from your reports",
        items: [
          "With macOS’s Reduce transparency on, the sidebar is one flat colour like Arc’s instead of blurring and stepping on activation (#156, Wladimir; the blur dropping on activation without it is still open).",
          "Closing Picture in Picture with its ✕ pauses the video (Abhi Kanani on X).",
          "The command bar’s glow stays on the bar (Abhi Kanani on X).",
          "Shift-click in a Little Window opens the link there, as in Little Arc (Abhi Kanani on X).",
        ],
      },
    ],
    changes: {
      added: [
        "Peek as a card with its own bar and Close, Expand and Add To Split (Abhi Kanani)",
        "⇧⌘T right after closing a Peek brings it back",
        "Space themes on Auto have a light and a dark half that follow macOS (#155, neolytic)",
        "Share Favorites across Spaces with the same profile, off by default (#154, neolytic)",
        "Arc’s “Drag to add Favorites” card in a space with no favorites (#157, Wladimir)",
        "Spaces ▸ Change Profile and “Which Spaces should use this Profile?”",
        "A Share button on the “Copied Current URL” toast (Abhi Kanani)",
        "Settings ▸ Tabs ▸ Tab Cleanup: force tabs out of memory after a time, or when the Mac is short of memory (#153, Wladimir)",
      ],
      changed: [
        "Peek opens and closes on Arc’s curves, drawn on Core Animation (Abhi Kanani)",
        "A same-site link that opens a new tab, and window.open, peek from a pinned tab, as in Arc",
        "Add To Split from a pinned tab makes a new split in Today and leaves the pinned tab alone",
        "The space tooltip shows the space’s profile and ⌃ keys; every tooltip takes the space’s tones (#152, Wladimir)",
        "New Space starts on the focused space’s profile",
        "A sleeping tab keeps its history and scroll position; a tab in a call stays awake (#153, Wladimir)",
        "The sidebar follows Reduce transparency like Arc (#156, Wladimir)",
        "Shift-click in a Little Window opens the link there; ⇧⌘C shows the toast (Abhi Kanani)",
        "Chromium engine build cef-156.0.15-codecs11",
      ],
      fixed: [
        "Closing Picture in Picture with its ✕ pauses the video (Abhi Kanani)",
        "The command bar’s glow stays on the bar after Tab empties the list (Abhi Kanani)",
        "One sidebar refresh per theme change instead of three (#156, Wladimir)",
      ],
    },
  },
  {
    version: "0.1.28",
    date: "2026-11-03",
    title: "Pinned tabs and closing like Arc, notifications, Arc’s loading bar",
    summary:
      "A pinned tab that leaves its page now shows Arc’s slash and goes back with a click on its icon, and every close button, ⌘W and split behaves the way Arc’s do. Sites can ask to send notifications, a loading bar runs at the top of the window, tabs rest the way Arc lets them, and an Arc import keeps each space on its own profile. Thank you, Wladimir, Anoninz and Abhi Kanani for the reports, and Kevin McKelvin for the loading bar.",
    highlights: [
      {
        title: "Pinned tabs that keep their page",
        body: "When a pinned tab leaves its page, a slash between its icon and its name says so. Hover the icon to see “Back to Pinned URL” and the pinned page’s own icon; a click takes the tab back. Hold ⌘ for “Separate From Pinned Tab”, which moves the page into a new Today tab first. Closing a pinned tab brings back its own name and icon, and inside folders the highlight starts after the indent. Reported by Wladimir in #139.",
        media: {
          src: "/releases/0.1.28/pinned-back.mp4",
          poster: "/releases/0.1.28/pinned-back.jpg",
          alt: "In the Studio space the pinned Cra tab has moved to another page, so a slash sits between its icon and its name; the pointer hovers the icon, the line under the name reads Back to Pinned URL, and a click takes the tab back to crabrowser.app",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Closing like Arc",
        body: "Every close button now follows Arc: a pinned tab shows a minus that unloads it and keeps it pinned while it’s open, away from its page or showing under a closed folder, and an ✕ that archives it otherwise; a Today tab archives. Each button closes only its own row, and ⌘W takes every picked tab, archiving them all if one is a Today tab. A pinned split has one button at its end, an open Today split an ✕ in each pane, and an open split draws its panes as pills. A typed address on another site opens a new tab from a pinned tab, links to another site open Peek, and the tab shows the peeked page’s icon. Reported by Wladimir in #139.",
      },
      {
        title: "Arc’s loading bar",
        body: "A thin loading bar runs at the top middle of the window while a page loads, as in Arc. Thank you, Kevin McKelvin, for #130.",
        media: {
          src: "/releases/0.1.28/loading-bar.mp4",
          poster: "/releases/0.1.28/loading-bar.jpg",
          alt: "A hard reload of the Instrument Serif page on Google Fonts: a short dark bar grows and fades at the top middle of the window, above the toolbar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Site scopes that bounce and glow",
        body: "Tab into a site’s search in the command bar and the bar bounces with Arc’s glow behind it. ⌥Return opens a suggestion as a split, the search engines are Chromium’s own (keywords included, editable in Settings), ⌘ over New Tab offers to paste and go, and ⇧⌘⌫ opens Clear Browsing Data, which now also clears archive entries in its range. Asked for by Abhi Kanani on X.",
        media: {
          src: "/releases/0.1.28/scope-glow.mp4",
          poster: "/releases/0.1.28/scope-glow.jpg",
          alt: "⌘T opens the command bar, wiki is typed, and Tab turns it into a Wikipedia search: an orange Wikipedia pill appears, the bar bounces and a warm glow fades behind it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Folders that open on a hinge",
        body: "Folder icons open and close on Arc’s hinge as their tabs show and hide. Asked for by Abhi Kanani on X.",
        media: {
          src: "/releases/0.1.28/folder-hinge.mp4",
          poster: "/releases/0.1.28/folder-hinge.jpg",
          alt: "In the sidebar the Reading list folder is clicked: its icon tilts open while Typography and Color theory slide in below, then a second click closes it again",
          width: 560,
          height: 520,
          density: 1.5,
        },
      },
      {
        title: "Picked tabs move together",
        body: "Tabs picked with ⇧ or ⌘ and dragged onto another space’s icon, or into its list, all move there, in their order.",
        media: {
          src: "/releases/0.1.28/drag-picked.mp4",
          poster: "/releases/0.1.28/drag-picked.jpg",
          alt: "Hacker News and Are.na are picked in the Studio space and dragged together onto the Personal space’s icon in the dock; the sidebar switches to Personal, where both tabs now sit under its pinned tabs",
          width: 560,
          height: 1400,
        },
      },
      {
        title: "Notifications",
        body: "Sites can ask to send notifications, with Cra’s permission sheet, and a click on one opens its page. Notification blocks Cra saved quietly before are reset to Ask once. macOS asks twice the first time, for Cra and for its helper.",
      },
      {
        title: "Each space keeps its Arc profile",
        body: "An Arc import now puts every space on its own Cra profile, with that profile’s sign-ins, pinned extensions and extensions. Spaces an earlier import left on Default can go back with Settings ▸ Profiles ▸ Rebuild from Arc…. Reported by Wladimir in #131.",
      },
      {
        title: "A Secure DNS menu",
        body: "Settings ▸ Privacy has a Secure DNS menu next to “Always use secure connections”: Automatic, Off, Google, Cloudflare, Quad9, OpenDNS, CleanBrowsing, DNS4EU or your own. It’s the same setting as chrome://settings, and it applies at once. Asked for by Wladimir in #133.",
        media: {
          src: "/releases/0.1.28/secure-dns.png",
          alt: "Settings ▸ Privacy in dark mode: Block ads and trackers, Always use secure connections, and a Secure DNS row set to Automatic, above Clear Browsing Data",
          width: 1556,
          height: 1018,
        },
      },
      {
        title: "Tabs rest like Arc",
        body: "Background tabs freeze after 30 minutes and sleep after 4 hours, as in Arc, and the 10 tabs you used last never do. There’s no setting for it any more. Pages also start faster: Cra no longer captures or probes a page while it loads. Reported by Wladimir in #136.",
      },
      {
        title: "Fixes from your reports",
        items: [
          "Picture in Picture plays on a click on play, resizes from every edge and shows resize cursors with another app in front (#134, Wladimir).",
          "The permission sheet says what a page asks for, in Chrome’s words, in tabs and Little Windows (#137, Anoninz).",
          "The developer bar’s Console and Network switch DevTools to that panel instead of closing it (#138, Wladimir).",
          "The fullscreen sidebar’s tint is built the way AppKit builds it (#132, Wladimir).",
          "The performance recorder counts freezes and passes the way its reports say (#135, Wladimir).",
        ],
      },
    ],
    changes: {
      added: [
        "Arc’s slash on a pinned tab away from its page; its icon goes back, ⌘ separates the page into a Today tab (#139, Wladimir)",
        "Web notifications: sites can ask, and a click opens the page",
        "A loading bar at the top middle of the window (#130, Kevin McKelvin)",
        "Settings ▸ Privacy ▸ Secure DNS (#133, Wladimir)",
        "Settings ▸ Profiles ▸ Rebuild from Arc… (#131, Wladimir)",
        "⌥Return opens a command bar suggestion as a split (Abhi Kanani)",
        "⌘ + New Tab pastes and goes; ⇧⌘⌫ opens Clear Browsing Data (Abhi Kanani)",
        "The tab a Peek came from shows the peeked page’s icon (#139, Wladimir)",
      ],
      changed: [
        "Close buttons, ⌘W and split buttons work as in Arc; each button closes only its row (#139, Wladimir)",
        "A pinned tab goes back to its own name and icon when closed (#139, Wladimir)",
        "Only developer-mode sites and pull requests show a line under the tab’s name (#139, Wladimir)",
        "Rows sit 8 pt from the sidebar edge and nested rows step 16 pt, as in Arc (#139, Wladimir)",
        "A typed address on another site opens a new tab from a pinned tab; Peek opens for links to another host (#139, Wladimir)",
        "The command bar bounces and glows when you Tab into a site’s search (Abhi Kanani)",
        "Search engines are Chromium’s, keywords included (Abhi Kanani)",
        "Folder icons open on Arc’s hinge (Abhi Kanani)",
        "An Arc import keeps each space on its own profile (#131, Wladimir)",
        "Tabs freeze after 30 minutes and sleep after 4 hours, the 10 most recent never; the setting is gone (#136, Wladimir)",
        "Picked tabs dragged to another space all move",
        "The permission sheet names what a page asks for, in Chrome’s words (#137, Anoninz)",
        "Chromium engine build cef-156.0.15-codecs10",
      ],
      fixed: [
        "Pages started slower while Cra captured and probed them during load (#136, Wladimir)",
        "Picture in Picture dragged instead of playing, and couldn’t be resized from its edges (#134, Wladimir)",
        "Console and Network in the developer bar closed DevTools (#138, Wladimir)",
        "The fullscreen sidebar could rest too dark after a swipe (#132, Wladimir)",
        "The performance recorder split one wake into several passes and could hang on a real freeze (#135, Wladimir)",
        "Little Windows blocked notifications for a site without asking (#137, Anoninz)",
        "Clear Browsing Data kept archive entries from the cleared range (Abhi Kanani)",
        "Closing a pinned tab kept the last page’s name (#139, Wladimir)",
      ],
    },
  },
  {
    version: "0.1.27",
    date: "2026-11-02",
    title: "Arc’s Capture, live extension icons and Shift + wheel spaces",
    summary:
      "Capture puts the page on the clipboard with Arc’s Save toast, extension buttons follow their icon and badge as they change, and Shift + a mouse wheel over the sidebar switches spaces. ⌘W picks the next tab the way Arc does, context menus show their shortcuts, a Little Window’s page goes to any space with ⌃⌘1–9, and allowing the camera on Google Meet no longer crashes Cra. Thank you, Wladimir, Anoninz, yrshkd and Abhi Kanani for the reports, and Quinn Battersby for the YouTube fix.",
    highlights: [
      {
        title: "Capture like Arc",
        body: "Capture this page, in the Site Control Center or with ⇧⌘2, now puts the page on the clipboard with the screenshot sound and says “Screenshot Copied to Clipboard” in Arc’s toast, with a Save button for when you want a file. Chromium draws the image, so it’s never blank, on any display and behind other windows, and Finder no longer opens. Share keeps the control center open under its list, and the lock badge shows the site’s certificate, or “Not Secure”. Reported by Wladimir in #90.",
        media: {
          src: "/releases/0.1.27/capture.mp4",
          poster: "/releases/0.1.27/capture.jpg",
          alt: "On crabrowser.app in the Studio space, ⇧⌘2 brings in a Screenshot Copied to Clipboard toast at the top right of the page; the pointer clicks its Save button and a Save As sheet set to Downloads opens over the page, then closes",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Extension icons and badges that change",
        body: "Pinned extension buttons, the Site Control Center and the Extensions menu now follow what an extension sets while it runs: ZeroOmega’s profile ring, AdGuard’s paused shield, and the badge with a count or a warning, drawn the way Arc draws it. Extensions also follow the space’s profile: each profile keeps its own pinned buttons, an extension’s options page opens in a space on the profile that asked for it, and Export Diagnostics names the extension whose proxy is in force. An extension page restored at launch now loads instead of showing an error. Reported by Wladimir in #106 and #107.",
        media: {
          src: "/releases/0.1.27/badge.png",
          alt: "The Site Control Center open under the toolbar: a pinned extension button and its tile under Extensions both carry a small red badge with the number 3, above Developer Mode, Block Ads & Trackers and the Secure lock",
          width: 500,
          height: 800,
          density: 1.25,
        },
      },
      {
        title: "Shift + wheel switches spaces",
        body: "Hold Shift and turn a mouse wheel over the sidebar, or tilt the wheel sideways, to move to the next or previous space, with Arc’s timing: one slow notch does nothing, a flick switches. Before your first space the Library slides in. Asked for by Anoninz in #93.",
        media: {
          src: "/releases/0.1.27/wheel-spaces.mp4",
          poster: "/releases/0.1.27/wheel-spaces.jpg",
          alt: "With the pointer over the sidebar, Shift + wheel flicks move from the Studio space to Personal and Weekend and back, and one more flick slides in the Library before the next returns to Studio",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Shortcuts in context menus",
        body: "Right-click menus on tabs, favorites, spaces and splits show each item’s shortcut, your own from keybindings.json included, and the reload chevron in developer mode lists Clear Cookies and Refresh and Clear Cache and Refresh, as in Arc. Reported by Wladimir in #89.",
        media: {
          src: "/releases/0.1.27/context-menu.png",
          alt: "The right-click menu of a pinned tab in the sidebar, with ⌘D next to Unpin Tab and ⇧⌘C next to Copy Link",
          width: 918,
          height: 1140,
        },
      },
      {
        title: "A performance recorder that stays on your Mac",
        body: "Settings ▸ Performance shows what Cra records about its own speed on your Mac: freezes and what came just before them, CPU and memory per process, slow pages and crashed tabs. Nothing leaves the Mac; Help ▸ Export Diagnostics adds it as perf.json when you choose to send a report. Suggested by Wladimir in #91.",
        media: {
          src: "/releases/0.1.27/performance.png",
          alt: "Settings ▸ Performance in dark mode: Record performance switched on, a finding about short stalls since launch, and main-thread counts for stalls, freezes, the longest pause and the typical pass",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "⌘W like Arc",
        body: "Closing a tab now shows the tab you were on just before it, if its page is still loaded, and otherwise the Today tab above it on screen, as in Arc. Closing a pinned tab or the last Today tab leaves nothing selected instead of reloading a pinned tab. Reported by Anoninz in #105.",
      },
      {
        title: "Little Windows to any space",
        body: "In a Little Window, ⌃⌘1 to ⌃⌘9 send the page to that space. Every “Open in” now uses a window that already shows the space, as Arc does, instead of switching the window you used last. Asked for by Anoninz in #92.",
      },
      {
        title: "Fixes from your reports",
        items: [
          "Allowing camera and microphone on Google Meet crashed Cra when macOS hadn’t given it access yet (#111, yrshkd).",
          "⌃Tab no longer lists closed pinned tabs (Abhi Kanani on X).",
          "Return on a completed address switches to its open tab (Abhi Kanani on X).",
          "Settings ▸ Privacy ▸ Clear Browsing Data also clears the command bar’s history (Abhi Kanani on X).",
          "A playing video goes to Picture in Picture when its window is covered (Abhi Kanani on X).",
          "A fresh YouTube tab in Theater mode opens at the top of the page (Quinn Battersby).",
        ],
      },
    ],
    changes: {
      added: [
        "Capture puts the page on the clipboard with Arc’s Save toast (#90, Wladimir)",
        "Live extension icons, titles and badges in the toolbar, the Site Control Center and the Extensions menu (#106, Wladimir)",
        "Pinned extensions per profile (#107, Wladimir)",
        "Shift + wheel or a sideways wheel over the sidebar switches spaces (#93, Anoninz)",
        "⌃⌘1–9 send a Little Window’s page to that space (#92, Anoninz)",
        "Shortcut glyphs in context menus; Clear Cookies and Clear Cache in the reload chevron (#89, Wladimir)",
        "Settings ▸ Performance and perf.json in Export Diagnostics (#91, Wladimir)",
        "cra.log and Export Diagnostics say which secure DNS mode and provider is in effect (#110, Wladimir)",
        "Export Diagnostics names the extension that controls the proxy (#107, Wladimir)",
      ],
      changed: [
        "⌘W shows the previous tab if its page is loaded, else the Today tab above, like Arc (#105, Anoninz)",
        "“Open in <space>” uses a window that already shows the space (#92, Anoninz)",
        "Capture no longer saves to Downloads or opens Finder; use Save on the toast (#90, Wladimir)",
        "Share keeps the Site Control Center open, and the lock badge shows the certificate (#90, Wladimir)",
        "An extension’s options page opens in a space on the profile that asked for it (#107, Wladimir)",
        "Settings ▸ Privacy ▸ Clear Browsing Data opens Chrome’s dialog, which also clears the command bar’s history (Abhi Kanani)",
        "A playing video goes to Picture in Picture when its window is covered (Abhi Kanani)",
        "Pinned extension buttons are 16 pt and have no tooltip, as in Arc (#106, Wladimir)",
        "Chromium engine build cef-156.0.15-codecs7",
      ],
      fixed: [
        "Allowing camera and microphone on Google Meet crashed Cra (#111, yrshkd)",
        "Capture this page saved a blank image on other displays or behind other windows (#90, Wladimir)",
        "The toolbar could build once with the previous tab’s colour and buttons on a tab switch (#84, Wladimir)",
        "⌃Tab listed closed pinned tabs (Abhi Kanani)",
        "Return on an address completed from an open tab opened a new tab instead of switching (Abhi Kanani)",
        "With Today empty, a gap stayed between the pinned tabs and New Tab (Abhi Kanani)",
        "A space that opened collapsed pointed its header chevron down",
        "A fresh YouTube tab in Theater mode opened partway down the page (#126, Quinn Battersby)",
        "An extension page restored at launch showed Chromium’s error page",
      ],
    },
  },
  {
    version: "0.1.26",
    date: "2026-11-02",
    title: "Background tabs, Arc’s toast and Move to Space",
    summary:
      "⌘Return in the command bar opens a page in the background and keeps the bar open, a tab you pick inside a closed folder shows up under it, and a tab you move to another space takes you with it. Confirmations share Arc’s one toast, downloads show their progress in the downloads list, and the toolbar, the developer bar and Picture in Picture behave like Arc’s. Thank you, Anoninz, Wladimir, Vidhanth, Jash and Michal, for the reports behind this release.",
    highlights: [
      {
        title: "Open pages in the background",
        body: "Type an address or a search in the command bar (⌘T) or the URL editor (⌘L) and press ⌘Return: the page opens in a new tab at the top of Today and the tab you’re on stays in front. The bar stays open with what you typed, so each ⌘Return opens one more, and a “Switch to Tab” row opens its page again instead of switching, as in Arc. ⌘Return did nothing before. Reported by Anoninz in #85.",
        media: {
          src: "/releases/0.1.26/background-tabs.mp4",
          poster: "/releases/0.1.26/background-tabs.jpg",
          alt: "In the Studio space, ⌘L opens the URL editor, wikipedia.org/wiki/Kerning is typed and ⌘Return is pressed twice; the bar stays open and Kerning – Wikipedia tabs appear in Today under New Tab",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "One toast, Arc’s",
        body: "With the sidebar hidden, a background tab says “New Tab Created” in Arc’s toast at the top of the page; another one while it’s up gives it a little bump. Copy URL, Copy URL as Markdown and Cannot Add New Pane now use the same toast instead of a message in the address field, light or dark with your space. The download cards in the corner are gone too: like Arc, Cra shows a download’s size, progress and speed, or “Failed to Download”, in the downloads list you get by hovering the Library button.",
        media: {
          src: "/releases/0.1.26/new-tab-toast.mp4",
          poster: "/releases/0.1.26/new-tab-toast.jpg",
          alt: "With the sidebar hidden, the URL editor opens over crabrowser.app, wikipedia.org/wiki/Serif is typed, ⌘Return is pressed and a pale New Tab Created toast springs in at the top right of the page while the editor stays open",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "Tabs in closed folders stay in sight",
        body: "Pick a pinned tab that lives in a closed folder, from the command bar or anywhere else, and it now shows up right under that folder, whose icon gets three dots, instead of hiding inside it. The folder stays closed, as in Arc; open it to see the rest, and close it again to keep just the tab you’re on. Reported by Anoninz in #85.",
        media: {
          src: "/releases/0.1.26/folder-peek.mp4",
          poster: "/releases/0.1.26/folder-peek.jpg",
          alt: "The URL editor finds Typography, a tab in the closed Reading list folder; Return on its Switch to Tab row opens the Typography article, and the tab appears under the still-closed Reading list folder in the sidebar",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "Move a tab to a space and go with it",
        body: "⌃⌘1 to ⌃⌘9 move the tab you’re on to that space’s Today and take the window there with it, and so do the command bar’s Move Tab to <space> and the sidebar’s Move to ▸ <space>, like Arc’s “Move to Today in”. A tab in a split brings its split along. Asked for by Anoninz in #86.",
        media: {
          src: "/releases/0.1.26/move-to-space.mp4",
          poster: "/releases/0.1.26/move-to-space.jpg",
          alt: "The OKLCH Color Picker tab is open in the light Studio space; ⌃⌘2 moves it and the window slides to the dark Personal space with the tab selected in its Today",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "The Library button slides",
        body: "The Library button and ⇧⌘L now slide the Library in and out the way swiping into it does, with the same spring, and a second press while it moves turns it around.",
        media: {
          src: "/releases/0.1.26/library-button.mp4",
          poster: "/releases/0.1.26/library-button.jpg",
          alt: "A click on the Library button slides the Library in with Downloads, Spaces and Archived Tabs, and a second click slides the Studio space back",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "A toolbar like Arc’s",
        body: "The address shows the site alone, with Show Full URL in its right-click menu for the whole address, and its link glyph is Arc’s Copy URL button with its own hover. A click on empty toolbar space no longer opens the command bar, and a click on the address while the bar is open closes it. In developer mode the bar has Arc’s Toggle Console, Toggle Network Panel and Inspect Element (⌥⌘J, ⌥⌘C), and every tab of the site shows its host under the title. The bar also keeps a tab’s colour while its page comes back instead of flashing white. Reported by Wladimir in #84 and #88.",
      },
      {
        title: "Picture in Picture every time",
        body: "Leaving a tab with a playing video now opens Picture in Picture every time, not once in a while, and Chrome’s own controls no longer show up under Cra’s after you resize the window. Reported by Michal Sambora on X.",
      },
      {
        title: "Notifications, voice and Safe Browsing",
        body: "Sites can send push notifications, voice input on sites that use the Web Speech API works on this Mac without sending audio anywhere, and Safe Browsing warns before known phishing and malware pages, with its lists updated once a day. Cra comes with an updated engine build for these.",
      },
    ],
    changes: {
      added: [
        "⌘Return in the command bar and the URL editor opens the page in a background tab and keeps the bar open (#85, Anoninz)",
        "A tab picked inside a closed folder shows under the folder, which gets three dots (#85, Anoninz)",
        "Move Tab to Space 1–9 (⌃⌘1–9) and the command bar’s Move Tab to <space> move the tab and follow it (#86, Anoninz)",
        "Show Full URL in the address’s right-click menu (#88, Wladimir)",
        "Developer mode: Toggle Console, Toggle Network Panel and Inspect Element in the bar, the site’s host under each tab (#88, Wladimir)",
        "Running, failed and cancelled downloads in the downloads list, with size and speed",
        "Web Push notifications, on-device speech recognition and Safe Browsing",
        "Help ▸ Export Diagnostics also reports page frame rates, display refresh rates and Stage Manager (#80, Jash Sayani)",
      ],
      changed: [
        "Confirmations use Arc’s toast; the download cards are gone",
        "The address shows the site alone, and its link glyph copies the URL (#88, Wladimir)",
        "A click on empty toolbar space no longer opens the command bar; a click on the address closes an open one (#88, Wladimir)",
        "The sidebar’s Move to ▸ <space> on the open tab follows it (#86, Anoninz)",
        "The Library button and ⇧⌘L slide the Library like the swipe",
        "A click on a closed folder that shows a tab under it closes it, as in Arc",
        "Chromium engine build cef-156.0.15-codecs5",
      ],
      fixed: [
        "⌘Return in the command bar did nothing (#85, Anoninz)",
        "After a relaunch, tabs in a space on the Default profile loaded in another space’s profile (#81, Vidhanth)",
        "With two windows, hovering the front window’s edge brought out the back window’s hidden sidebar (#82, Vidhanth)",
        "The sidebar showed the window behind it sharp for a moment on activation, and solid themes went near-black in full screen (#83, Wladimir)",
        "The toolbar flashed white on a tab switch (#84, Wladimir)",
        "Clicking an extension’s button while its popup was open closed and reopened it (#87, Wladimir)",
        "Picture in Picture opened only now and then when leaving a video tab, and showed Chrome’s controls after a resize (Michal Sambora)",
      ],
    },
  },
  {
    version: "0.1.25",
    date: "2026-11-01",
    title: "Edit pinned URLs and swipe into the Library",
    summary:
      "Pinned tabs and favorites can change the address they open, from a dialog built like Arc’s. Two fingers past your first space pull the Library in, and the Spaces page scrolls sideways when your spaces don’t fit. Extension settings open without a full-screen window sliding away. Thank you, Anoninz, for the pinned URL dialog and the menu idea, and Wladimir for tracking down the extension bugs.",
    highlights: [
      {
        title: "Edit a pinned URL",
        body: "Right-click a pinned tab or a favorite and choose Edit Pinned URL… to change the address it opens, in Arc’s dialog: “This is what opens first when you click this tab or its favicon.” Replace Pinned URL with Current pins the page you’ve navigated to instead. A tab still on its pinned page goes to the new address, and one you’ve browsed away keeps its page. Arc tucks both into an Edit Pinned Page submenu; Cra puts them right after Rename…, where they’re easier to find. Asked for in #54 and built in #55 by Anoninz, who also suggested the flatter menu. Thank you, Anoninz.",
        media: {
          src: "/releases/0.1.25/edit-pinned-url.mp4",
          poster: "/releases/0.1.25/edit-pinned-url.jpg",
          alt: "The pointer right-clicks the pinned VictorKildahl/cra tab, and the menu shows Unpin Tab, Add to Favorites, Rename…, Use Page Title, Edit Pinned URL… and Replace Pinned URL with Current; Edit Pinned URL… opens a navy dialog with the address selected, github.com/VictorKildahl/cra/releases is typed in and Save closes it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Swipe into the Library",
        body: "Swipe two fingers right past your first space and the Library slides in like another space, with Downloads, Spaces and Archived Tabs, and the sidebar widens as it comes, as in Arc. Swipe back and you’re in your space again. It moves with your fingers and lands the way space swipes do, and pages hold still until it has landed. Two-finger touches on the tab list no longer flash its scroller.",
        media: {
          src: "/releases/0.1.25/library-swipe.mp4",
          poster: "/releases/0.1.25/library-swipe.jpg",
          alt: "A two-finger swipe on the Studio space's sidebar slides the Library in from the left, showing Downloads, Spaces and Archived Tabs beside an empty Downloads list, then a swipe the other way brings the Studio space back",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A Spaces page that scrolls",
        body: "When your spaces don’t fit, the Spaces page scrolls sideways, with two fingers over any card or Shift and the mouse wheel, to the + for a new space. It leaves the page beside it 56 points, as in Arc, and follows the window when you resize it, and the theme editor sits beside its card.",
        media: {
          src: "/releases/0.1.25/spaces-scroll.mp4",
          poster: "/releases/0.1.25/spaces-scroll.jpg",
          alt: "On the Spaces page the Studio, Personal, Weekend and Reading cards scroll left under two fingers until the blue + for a new space shows, then scroll back to Studio",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Extension settings that behave",
        body: "Opening an extension’s settings, like SwitchyOmega’s Options, no longer slides a full-screen Cra away to the desktop and back. If the settings are already open, the extension now brings that tab to the front instead of doing nothing or opening it twice. This needed a small change to Chromium, so Cra comes with an updated engine build. Reported by Wladimir in #38.",
      },
    ],
    changes: {
      added: [
        "Edit Pinned URL… and Replace Pinned URL with Current for pinned tabs and favorites, right after Rename… (#54, #55, Anoninz)",
        "Swipe two fingers past the first space to open the Library",
        "The Spaces page scrolls sideways with two fingers or Shift and the wheel, and follows the window’s width",
      ],
      changed: [
        "An extension’s settings page opens once: opening it again selects the open tab (#38, Wladimir)",
        "The update cards’ icons stay visible on pale spaces",
        "Chromium engine build cef-156.0.15-codecs2, with Cra’s two new patches",
      ],
      fixed: [
        "Opening an extension’s settings in full screen slid the window away to the desktop and back (#38, Wladimir)",
        "An extension couldn’t bring its open settings tab to the front (#38, Wladimir)",
        "Chromium no longer crashes if an extension that is turned off is triggered anyway (#41, Wladimir)",
        "Typing localhost:3000 in the command bar opened a broken address instead of http://localhost:3000 (#55, Anoninz)",
        "The tab list’s scroller flashed on two-finger space swipes",
      ],
    },
  },
  {
    version: "0.1.24",
    date: "2026-11-01",
    title: "Arc’s space menu, tab search and developer bar",
    summary:
      "The space header gets Arc’s ••• and its whole space menu, and typing % in the command bar searches the space’s open tabs. Developer mode has Arc’s striped bar, the sidebar keeps the active tab in view, and pages that are still loading no longer flash white in dark themes. Help ▸ Export Diagnostics collects what a bug report needs. Every issue in this release, #36 to #51, was reported by Wladimir, most with the cause already tracked down. Thank you, Wladimir.",
    highlights: [
      {
        title: "Arc’s space menu",
        body: "Hover a space’s name and Arc’s ••• appears beside it. It opens the same menu as in Arc: change the space’s icon to an emoji or a symbol, rename it in place, edit its theme colour, give it a profile or a new one, add a folder or a live folder, export the space into a folder, or delete it. Manage Spaces opens a new Spaces page in the Library. The header row itself now matches Arc too, with the chevron turning right when the space is collapsed. Asked for by Wladimir in #39 and #40.",
        media: {
          src: "/releases/0.1.24/space-menu.mp4",
          poster: "/releases/0.1.24/space-menu.jpg",
          alt: "The pointer moves onto the Studio space header, a chevron replaces the space's icon and ••• appears at the right; clicking ••• opens the space menu with Change Space Icon, Rename Space, Edit Theme Color, Set Profile, New Folder, Live Folders, Export into Folder, Manage Spaces and Delete Space, and Set Profile opens its submenu",
          width: 1280,
          height: 880,
        },
      },
      {
        title: "Every space side by side",
        body: "Manage Spaces… in the space menu widens the sidebar into the Library’s Spaces page, as in Arc: every space is a card in its own colours with its pinned and Today tabs, a brush for its theme, a handle to reorder it and its own ••• menu, and a + at the end makes a new space. Asked for by Wladimir in #40.",
        media: {
          src: "/releases/0.1.24/manage-spaces.mp4",
          poster: "/releases/0.1.24/manage-spaces.jpg",
          alt: "In the Studio space's ••• menu the pointer picks Manage Spaces…, and the sidebar widens into the Spaces page: Studio, Personal, Weekend and Reading side by side as cards in their own colours, each with its tabs, a brush, a move handle and •••, and a blue + after the last card",
          width: 1520,
          height: 974,
        },
      },
      {
        title: "Arc’s theme editor",
        body: "A card’s brush, or Edit Theme Color… in the space menu, opens Arc’s theme editor beside the sidebar: a colour pad where the angle picks the hue and the distance the saturation, Auto, Light and Dark, one to three colours, Arc’s swatches, a wave slider for the intensity and a dial for the grain. Every change shows in the space at once.",
        media: {
          src: "/releases/0.1.24/theme-editor.mp4",
          poster: "/releases/0.1.24/theme-editor.jpg",
          alt: "On the Spaces page the pointer clicks the brush on the dark Personal card and Arc's theme editor opens at the right with a dark colour pad, a row of swatches, a wave slider and a grain dial; clicking the pink swatch turns the Personal card and the editor pink, then the green swatch turns them green, and Escape closes the editor",
          width: 1520,
          height: 974,
        },
      },
      {
        title: "Search your tabs with %",
        body: "Type % in the command bar and press Tab: a Tabs pill appears and whatever you type next searches only the open tabs of the space you’re in. Return switches to the tab. Backspace in an empty field puts the % back, and Escape returns the bar to how it opened. Arc has no tab search, so this is built from Arc’s own scoped search, the one behind site search. Asked for by Wladimir in #49.",
        media: {
          src: "/releases/0.1.24/tab-search.mp4",
          poster: "/releases/0.1.24/tab-search.jpg",
          alt: "The command bar opens over crabrowser.app; typing % shows Search Tabs with a Tab key hint, pressing Tab turns it into a Tabs pill listing the space's open tabs, typing in narrows them to Instrument Serif, Linear, Hacker News, Changelog and Wikipedia, each marked Switch to Tab, and Escape returns the bar to its plain search",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "Arc’s developer bar",
        body: "Sites you develop on get Arc’s developer bar: 40 points tall in the space’s colour, with its diagonal stripes, and the address edits in place with the whole URL selected. Toolbar buttons now take the first click after you’ve clicked in DevTools, the Extensions popover stays open on a long press, and DevTools docks a little sooner. Reported by Wladimir in #42.",
      },
      {
        title: "The sidebar follows you",
        body: "Whatever tab you open becomes visible in the sidebar: ⌘T’s New Tab row, a tab the command bar opens, the tab Escape goes back to, Next Tab. As in Arc, the list scrolls only as far as it has to and leaves a row that’s already showing alone, so a list you scrolled by hand stays put. The New Tab row now sits above Today, where Arc has it. Asked for by Wladimir in #47.",
      },
      {
        title: "No white flash in dark themes",
        body: "A tab that loads again, after sleeping or a relaunch, used to flash white before its page painted. Now the page area is black while websites are dark and white while they’re light, as in Arc, and the toolbar keeps the tab’s colour. Reported by Wladimir in #46.",
      },
      {
        title: "Arc’s update cards",
        body: "When an update is ready, and after Cra has updated, the card at the bottom of the sidebar is Arc’s: the same white card, the heart and the sparkles, with links to what’s new and to sponsoring Cra.",
        media: {
          src: "/releases/0.1.24/update-card.png",
          alt: "A white card at the bottom of a light sidebar titled Cra updated! with a close button, a heart icon beside What’s new and a gift icon beside Sponsor Cra",
          width: 520,
          height: 250,
        },
      },
      {
        title: "Export Diagnostics",
        body: "Help ▸ Export Diagnostics… saves a zip to attach to a GitHub issue: Cra’s log of what each tab’s page did, Chromium’s log, the GPU report, your extensions and the last week’s crash reports. Addresses are cut down to their site, your home folder to ~, and nothing is sent anywhere.",
      },
    ],
    changes: {
      added: [
        "Arc’s ••• on the space header and its space menu: icon, rename, theme, profile, folders, export and delete (#40, Wladimir)",
        "A Spaces page in the Library, from Manage Spaces…: every space as a card, to reorder or edit them (#40, Wladimir)",
        "Arc’s theme editor, from a space card’s brush or Edit Theme Color… (#40, Wladimir)",
        "% then Tab in the command bar searches the space’s open tabs (#49, Wladimir)",
        "Help ▸ Export Diagnostics… and a log of what each tab’s page did",
        "Picture in Picture from the now-playing player, which also shows the page’s live title",
      ],
      changed: [
        "The space header row matches Arc: chevron size and direction, hover and icon (#39, Wladimir)",
        "Developer mode has Arc’s 40 pt striped bar in the space’s colour, with in-place URL editing (#42, Wladimir)",
        "The sidebar scrolls the active row into view, as little as Arc does, and the New Tab row sits above Today (#47, Wladimir)",
        "The toolbar’s sidebar toggle and the command bar’s leading icon follow Arc’s rules (#50, Wladimir)",
        "Loading pages sit on Arc’s black or white canvas instead of flashing white (#46, Wladimir)",
        "The tab list’s scroller shows with “Show scroll bars: Always” or a mouse (#48, Wladimir)",
        "Extensions turned off in chrome://extensions leave Cra’s toolbar (#41, Wladimir)",
        "A newly installed extension shows in the Extensions popover at once (#43, Wladimir)",
        "The “update ready” and “Cra updated” cards in the sidebar match Arc’s",
        "Behind the scenes: a test layer that runs on every change, with recorded data-file fixtures and a core that doesn’t need AppKit (#44, #45, #51, Wladimir)",
      ],
      fixed: [
        "A crash right after onboarding, when a setting was saved while Cra relaunched (#36, Wladimir)",
        "The sidebar’s blur of what’s behind the window stays live instead of dropping out until a hover (#37, Wladimir)",
        "Clicking an extension turned off in chrome://extensions could crash Cra (#41, Wladimir)",
        "Toolbar buttons needed two or three clicks after a click in DevTools (#42, Wladimir)",
        "Incognito tabs were written to disk while their window was open",
        "YouTube’s icon never loaded in a new profile",
      ],
    },
  },
  {
    version: "0.1.23",
    date: "2026-10-31",
    title: "Arc’s now-playing player, split favorites and folder previews",
    summary:
      "Music and videos playing in other tabs get Arc’s player at the bottom of the sidebar, with track controls and a volume slider. Split views can be favorites, and hovering a folder previews its tabs. Tab sleeping finally unloads tabs, Arc’s solid-colour themes import as they look in Arc, and tabs playing sound show a speaker. Most of this was reported in detail by Wladimir (#28–#33). Thank you, Wladimir.",
    highlights: [
      {
        title: "Now playing",
        body: "Leave a tab that’s playing music or a video and a card appears at the bottom of the sidebar, as in Arc. Hover it to see every tab that’s playing, with its title, play and pause, previous and next track, and a volume slider. Videos get a Picture in Picture button, and the cards follow your space’s light or dark look. Suggested by Wladimir in #33.",
        media: {
          src: "/releases/0.1.23/now-playing.mp4",
          poster: "/releases/0.1.23/now-playing.jpg",
          alt: "Two cards at the bottom of a dark sidebar, Focus Mix and Design Matters, Ep. 214; hovering opens the stack with titles and controls, the volume button opens a slider that is dragged down, and the stack folds back when the pointer leaves",
          width: 520,
          height: 640,
        },
      },
      {
        title: "Folder previews",
        body: "Hover a closed folder and its tabs appear beside it, newest first, with a search field, as in Arc. Type to narrow them down and pick one without opening the folder. You can turn it off in Settings ▸ Tabs.",
        media: {
          src: "/releases/0.1.23/folder-preview.mp4",
          poster: "/releases/0.1.23/folder-preview.jpg",
          alt: "The pointer rests on the Reading list folder in the sidebar and a dark panel opens beside it listing Typography and Color theory; typing col narrows the list to Color theory",
          width: 1060,
          height: 720,
        },
      },
      {
        title: "Split views in Favorites",
        body: "A split view can be a favorite: one tile with its pages side by side, like a pinned split.",
        media: {
          src: "/releases/0.1.23/split-favorite.png",
          alt: "The favorites grid at the top of the sidebar, ending in a tile that shows the Linear and GitHub icons side by side",
          width: 520,
          height: 240,
        },
      },
      {
        title: "Tab sleeping that sleeps",
        body: "“Sleep tabs I haven’t looked at in” never unloaded a tab: almost every site counted as holding typed text or asking before it closes. Now only text you actually typed, or a page’s own warning before closing, keeps a tab awake, and Cra’s log says why. Tracked down by Wladimir in #32.",
      },
      {
        title: "Arc’s solid colours",
        body: "Importing from Arc now brings spaces with a single colour across as that colour, drawn the way Arc draws it, instead of a random gradient. Reported by Wladimir in #30.",
      },
    ],
    changes: {
      added: [
        "A now-playing player at the bottom of the sidebar, as in Arc (#33, Wladimir)",
        "A speaker on tabs playing sound, between the icon and the title; click it to mute (#28, Wladimir)",
        "A scroller for the tab list that shows while scrolling and can be dragged (#31, Wladimir)",
        "Split views as favorites",
        "Folder previews with search when hovering a closed folder, in Settings ▸ Tabs",
        "Export Spaces and Pinned Tabs as a bookmarks file, in Settings ▸ Advanced",
        "Peek can open from every tab, not only Favorites and Pinned tabs, in Settings ▸ Tabs (#12, Drazen)",
      ],
      changed: [
        "Importing from Arc keeps solid-colour themes and gives spaces without a theme one default colour (#30, Wladimir)",
        "Favorites with fewer than four tiles fill the row (#29, Wladimir)",
        "The space dock fits many spaces by shrinking its icons, as in Arc",
        "With the space header hidden, the tab list lines up with Arc in every case",
        "Chromium 156.0.8078.80 (#27)",
        "Cra’s own page script runs where websites can’t see it",
      ],
      fixed: [
        "Tab sleeping unloads tabs again; only typed text or a page’s own warning keeps a tab awake (#32, Wladimir)",
        "Buttons and tooltips no longer stay highlighted after the sidebar moves them under the pointer",
      ],
    },
  },
  {
    version: "0.1.22",
    date: "2026-10-30",
    title: "Edge-to-edge pages and Arc’s refresh button",
    summary:
      "Pages can now fill the window edge to edge, asked for by kcussiefil (#24). The refresh button turns and swaps to a stop button the way Arc’s does, so you can see a click or ⌘R land. DevTools stays open in every pane of a split view, and importing again makes new spaces instead of merging into old ones.",
    highlights: [
      {
        title: "Pages edge to edge",
        body: "Turn on Settings ▸ Tabs ▸ Pages fill the window edge to edge and the page loses its margin and rounded card, like a traditional browser, with the sidebar shown or hidden. Only the window’s own corners stay round. It’s off by default. Asked for by kcussiefil in #24. Thank you.",
        media: {
          src: "/releases/0.1.22/edge-to-edge.jpg",
          alt: "A Cra window with the sidebar on the left and crabrowser.app filling the rest of the window up to its top, right and bottom edges, with no margin or rounded card",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "The refresh button answers",
        body: "Pressing refresh turns its arrow a quarter turn, as in Arc, and lets go when you release. When the page starts loading the arrow shrinks into a stop button, and grows back when it’s done, for ⌘R too. Before, the icon swapped without a trace and a quick reload looked like nothing happened.",
        media: {
          src: "/releases/0.1.22/refresh-button.mp4",
          poster: "/releases/0.1.22/refresh-button.jpg",
          alt: "The toolbar’s refresh arrow turns a quarter turn while it’s pressed, turns back on release and fades into a stop button while the page reloads, then the same swap plays for ⌘R",
          width: 760,
          height: 116,
          density: 1,
        },
      },
      {
        title: "DevTools in every split pane",
        body: "Open DevTools on two pages of a split view and both stay open, each docked in its own pane.",
      },
      {
        title: "Importing makes new spaces",
        body: "Importing from another browser now always adds its spaces as new ones instead of merging them into spaces with the same name. A name that’s taken gets a number, so you can compare and keep what you want.",
      },
    ],
    changes: {
      added: [
        "Pages fill the window edge to edge, in Settings ▸ Tabs (#24, kcussiefil)",
        "The refresh button turns while pressed and fades into a stop button while a page loads, as in Arc",
      ],
      changed: [
        "DevTools stays open in every pane of a split view",
        "Importing adds new spaces every time; a taken name gets a number",
        "Settings panes taller than the window scroll, and long checkbox labels wrap",
      ],
      fixed: [
        "A tab restored at launch could stay blank and loading when an extension filters web requests",
      ],
    },
  },
  {
    version: "0.1.21",
    date: "2026-10-30",
    title: "Pinned split views and a quick way to clear cookies",
    summary:
      "A split view can now be pinned like a tab, Clear Cookies and Clear Cache are a few keystrokes away in the command bar, and if you only use one space you can hide its header. ⌘Z brings back the tab you just closed, asked for by sashkohristov (#21), and Sagar Dagdu fixed extensions showing up in spaces with another profile (#22, #23).",
    highlights: [
      {
        title: "Pin a split view",
        body: "Drag a split view into Pinned, or press ⌘D with one of its pages open, and the whole split stays there like a pinned tab, as in Arc. ⌘W closes it and keeps it pinned, and each page goes back to where it was when you pinned it. A split row now drags as one item, and right-clicking it shows Arc’s split menu, with each page’s own options under Tab Options.",
        media: {
          src: "/releases/0.1.21/pinned-split.mp4",
          poster: "/releases/0.1.21/pinned-split.jpg",
          alt: "The Web browser | Changelog split is dragged from Today into Pinned as one row, then clicked to open both pages side by side",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Clear cookies and cache from the command bar",
        body: "Type “clear” in the command bar for Clear Cache and Refresh and Clear Cookies and Refresh, the way Arc offers them. Cookies are cleared for the site you’re on, then the page reloads. Both are also in the View menu, and a command whose name you type now comes before the search row.",
        media: {
          src: "/releases/0.1.21/clear-cookies.mp4",
          poster: "/releases/0.1.21/clear-cookies.jpg",
          alt: "Typing “clear” in the command bar lists Clear Cache and Refresh, Clear Cookies and Refresh and Clear Today; “clear cook” puts Clear Cookies and Refresh first and Return reloads the page",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "Hide the space header",
        body: "If you only use one space, right-click its name and choose Hide Space Header, Arc’s option for people who don’t use spaces. The name and the space’s icon at the bottom of the sidebar go away; Show Space Header in the sidebar’s menu brings them back. It’s also in Settings ▸ Tabs.",
        media: {
          src: "/releases/0.1.21/hide-space-header.mp4",
          poster: "/releases/0.1.21/hide-space-header.jpg",
          alt: "Right-clicking the Studio header and choosing Hide Space Header removes the space’s name and its icon at the bottom of the sidebar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "⌘Z brings back a closed tab",
        body: "Press ⌘Z after closing a tab and it comes back, as in Arc. In a text field, ⌘Z still undoes your typing. Asked for by sashkohristov in #21.",
      },
      {
        title: "Extensions follow the space’s profile",
        body: "A space now shows only the extensions installed in its own profile, and clicking an extension from another profile no longer crashes Cra. Sagar Dagdu reported it in #22 and fixed it in #23. Thank you, Sagar.",
      },
    ],
    changes: {
      added: [
        "Pinned split views: drag a split into Pinned or press ⌘D on one of its pages",
        "Clear Cache and Refresh and Clear Cookies and Refresh in the command bar and the View menu",
        "Hide Space Header when you have one space, also in Settings ▸ Tabs",
        "⌘Z reopens the tab you closed last (#21, sashkohristov)",
        "Arc’s split view menu, with each page’s options under Tab Options",
      ],
      changed: [
        "A split view drags as one item in the sidebar",
        "⌘W on a pinned split closes the whole split and keeps it pinned",
        "Commands you name in the command bar come before the search row",
        "Search suggestions stay on screen while the next ones load, and the command bar no longer moves as its list changes",
        "Each space shows only its own profile’s extensions (#23, Sagar Dagdu)",
      ],
      fixed: [
        "Clicking an extension from another profile crashed Cra (#22, Sagar Dagdu)",
        "Picking “Stay” on a page’s “Leave site?” dialog crashed Cra",
        "Dropping a split view into Pinned pulled one page out of it",
      ],
    },
  },
  {
    version: "0.1.20",
    date: "2026-10-29",
    title: "Peek, Site Search and instant extension popups",
    summary:
      "Two more of Arc’s features: Peek opens links to other sites in a preview over the page, and Site Search takes you straight to a search on YouTube, GitHub or Wikipedia with Tab. Favorites rearrange into a narrower grid, spaces stay drawn while you swipe, and extension popups open almost instantly. Much of this release comes from the community: Quinn Battersby sent seven pull requests, and drale2k’s wishlist (#12) asked for Peek, the favorites grid and the swipe fixes.",
    highlights: [
      {
        title: "Peek",
        body: "A link to another site in a favorite or pinned tab now opens in a Peek, Arc’s preview window over the page, so the tab you pinned stays where it is. Shift-click opens any link in one. Click outside it or press Escape to go back, or “Open in” to keep it as a tab. Both are in Settings ▸ Tabs. Asked for by drale2k in #12.",
        media: {
          src: "/releases/0.1.20/peek.mp4",
          poster: "/releases/0.1.20/peek.jpg",
          alt: "Clicking a story in a pinned Hacker News tab opens it in a Peek over the dimmed window; a click outside closes it",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Site Search",
        body: "Start typing a site in the command bar and press Tab to search it directly, as in Arc: YouTube, GitHub, Wikipedia, Google Drive, Reddit, Spotify and a dozen more. The site’s pill sits in front of the field and the suggestions take its colour. Backspace on the empty field takes you back to what you typed.",
        media: {
          src: "/releases/0.1.20/site-search.mp4",
          poster: "/releases/0.1.20/site-search.jpg",
          alt: "Typing “yout” in the command bar completes youtube.com and offers Search YouTube with a Tab key hint; Tab turns it into a red YouTube pill and the search “lofi mix” is typed after it",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
      {
        title: "Favorites fit a narrow sidebar",
        body: "Favorites show four across while there is room and drop to two, then one, as the sidebar gets narrower, the way Arc lays them out. Swiping between spaces now draws the next space under your fingers instead of leaving it blank until you let go, and swipes work in the sidebar that slides in when it is hidden. From drale2k’s wishlist in #12.",
        media: {
          src: "/releases/0.1.20/favorites-grid.mp4",
          poster: "/releases/0.1.20/favorites-grid.jpg",
          alt: "Dragging the sidebar narrower turns the four-column favorites grid into two columns, and back",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Extension popups open almost instantly",
        body: "Before showing an extension’s popup, the browser engine animated the extension’s icon into a toolbar Cra keeps hidden, and waited for that animation to finish. Cra’s engine build now skips it, so popups open in well under a fifth of a second instead of about a third, and they appear in place instead of flashing somewhere else first. Pressing Escape in a popup no longer quits Cra.",
      },
      {
        title: "Contributions from Quinn Battersby",
        body: "Quinn sent a run of fixes this week. Thank you, Quinn.",
        items: [
          "A pinned extension’s right-click menu and icon style work in both toolbars (#14).",
          "The URL and the hidden sidebar’s top strip move the window when dragged (#15).",
          "Extension popups opened by a shortcut land under their button and on its display (#16).",
          "Closing tabs and tab sleeping no longer disturb a page you reopened (#17).",
          "The hidden sidebar slides in reliably when you move back to the edge, over the whole margin (#19).",
          "Popups stay open when you switch to another app (#20).",
        ],
      },
    ],
    changes: {
      added: [
        "Peek for links to other sites in favorites and pinned tabs, and for Shift-clicked links (#12, drale2k)",
        "Site Search in the command bar: type a site, press Tab",
        "Favorites switch between four, two and one columns with the sidebar’s width (#12, drale2k)",
        "Extension icon menus and styles in the compact and full toolbars (#14, Quinn Battersby)",
      ],
      changed: [
        "Extension popups open several times faster and appear in place",
        "The URL in the toolbar and the hidden sidebar’s top strip drag the window (#15, Quinn Battersby)",
        "Extension popups stay open when you switch to another app (#20, Quinn Battersby)",
        "The hidden sidebar slides in over the whole margin left of the page (#19, Quinn Battersby)",
        "Cra runs on a rebuilt browser engine",
      ],
      fixed: [
        "Pressing Escape in an extension popup quit Cra",
        "The next space stayed blank while swiping until you let go (#12, drale2k)",
        "Swiping between spaces did nothing in the hidden sidebar (#12, drale2k)",
        "Popups opened from an extension’s shortcut landed away from its button or on the wrong display (#16, Quinn Battersby)",
        "Closing a tab or a stale sleep check could disturb a page you had reopened (#17, Quinn Battersby)",
        "The hidden sidebar sometimes didn’t slide in when the pointer came back quickly (#19, Quinn Battersby)",
        "A link’s address showed in two bubbles at the bottom of the page",
        "A tab’s close button looked thin and off-centre on non-Retina displays",
      ],
    },
  },
  {
    version: "0.1.19",
    date: "2026-10-29",
    title: "Extension popups open right away",
    // no clip: speed fix; the popup looks the same, it just opens sooner
    summary:
      "Clicking an extension in the toolbar used to keep you waiting about two seconds before its popup appeared. Cra now runs on a rebuilt browser engine that opens it right away, so Bitwarden, 1Password and every other extension popup are ready when you are.",
    highlights: [
      {
        title: "Extension popups open right away",
        body: "Every extension popup waited out a two-second timeout inside the browser engine, which was asking for details about the popup’s page that would never come. Cra now ships its own build of the engine with that wait removed for extension popups, so a popup opens in under half a second instead of more than two.",
      },
    ],
    changes: {
      added: [],
      changed: ["Cra runs on a rebuilt browser engine"],
      fixed: ["Extension popups took about two seconds to open"],
    },
  },
  {
    version: "0.1.18",
    date: "2026-10-29",
    title: "A sidebar built for speed",
    summary:
      "The sidebar, the toolbar and the command bar are rebuilt on the Mac’s own interface toolkit, so swiping between spaces and scrolling your tabs take a fraction of the work. The command bar suggests searches as you type, pinned extensions can wear a monochrome icon, and a batch of fixes from your reports: tab spacing, the Library button, extension popups that wandered and clicks that didn’t land.",
    highlights: [
      {
        title: "A faster sidebar",
        body: "Cra’s sidebar, toolbar and command bar were drawn with SwiftUI, which redid a lot of work on every frame of a swipe or scroll. They’re now plain AppKit views, the way Arc builds its own. Swiping between spaces takes about a quarter of the work it did in 0.1.17 and scrolling the sidebar about half, and the command bar and Library open with less of a wait.",
      },
      {
        title: "Search suggestions in the command bar",
        body: "As you type, your search engine’s suggestions fill the command bar up to five rows, after your tabs, history and commands, like Arc. Cra asks the search engine directly without cookies. Turn it off in Settings ▸ Advanced ▸ Show search suggestions.",
      },
      {
        title: "Monochrome extension icons",
        body: "A colourful extension icon can stand out next to Cra’s quiet toolbar. Right-click a pinned extension, or use Extensions ▸ Toolbar Icons, to draw it in the toolbar’s ink, swap it for a symbol or an image of your own, or go back to the original. Monochrome keeps the mark and drops the background, so Bitwarden becomes its shield.",
        media: {
          src: "/releases/0.1.18/extension-icons.png",
          alt: "Cra’s toolbar with 1Password, React Developer Tools and Vercel pinned, all drawn in the toolbar’s grey ink",
          width: 1000,
          height: 96,
        },
      },
      {
        title: "Tabs with room to breathe",
        body: "Highlighted tabs now leave a small gap between them, as in Arc, instead of touching. The Library button sits centred again, and while the open tab is scrolled out of view, a small pill at the edge of the list takes you back to it.",
        media: {
          src: "/releases/0.1.18/sidebar.png",
          alt: "Cra’s sidebar with the selected tab highlighted, its rows spaced like Arc’s and the Library button centred in the bottom row",
          width: 520,
          height: 1100,
        },
      },
      {
        title: "Extension popups stay put",
        body: "An extension’s popup could open a little to the left or right depending on where you clicked its button, drift when its page grew, and open in an old spot after you moved the window. It now hangs from the button’s edge every time, and if you drag it somewhere, it keeps that place next to its button.",
      },
    ],
    changes: {
      added: [
        "Search suggestions from your search engine in the command bar",
        "Monochrome, symbol or custom icons for pinned extensions",
        "A pill that takes you back to the open tab when it’s scrolled out of view",
      ],
      changed: [
        "The sidebar, toolbar and command bar are AppKit views",
        "Highlighted tabs keep a gap between them, like Arc",
        "GitHub live folders sign in through your company’s single sign-on and retry on their own after a failure",
      ],
      fixed: [
        "Extension popups opened in different places",
        "A click on a tab could be taken as a tiny drag and do nothing",
        "The Library icon sat too low",
        "A new window’s empty page had square corners",
        "Cra could crash when a tab closed while it was still answering the browser engine",
      ],
    },
  },
  {
    version: "0.1.17",
    date: "2026-10-28",
    title: "Pages live inside the window",
    // no clip: speed work; nothing on screen looks different
    summary:
      "Pages now sit inside Cra’s window, the way Arc does it, instead of in a separate window laid over it. Switching and closing tabs, swiping between spaces, scrolling the sidebar and typing in the command bar all take less work, and copy and paste, shortcuts and right-click menus behave the same as before.",
    highlights: [
      {
        title: "Pages inside the window",
        body: "Until now every page was its own window that Cra kept in place over the sidebar’s card. Now the page lives in the card itself, so it moves, resizes and animates with it. Switching between tabs holds Cra up about a third less than in 0.1.16, and closing a tab about a fifth less.",
      },
      {
        title: "Smoother space swipes and sidebar scrolling",
        body: "Swiping between spaces used to lay out every tab in every space again on each frame of the swipe. Now the sidebar slides without that, the new space’s page appears right away, and scrolling the sidebar holds Cra up about half as much.",
      },
      {
        title: "A quicker command bar",
        body: "The command bar used to go through all your tabs, archived tabs and history from scratch on every key you typed. It now prepares that once when it opens, so typing keeps up.",
      },
    ],
    changes: {
      added: [],
      changed: [
        "Pages are part of Cra’s window instead of separate windows over it",
        "Space swipes and space switches slide the sidebar without laying it out on every frame",
        "Tooltips in the sidebar no longer each need their own view",
        "The command bar prepares its search when it opens instead of on every key",
        "Switching tabs reuses the page’s card and toolbar",
      ],
      fixed: [
        "Swiping between spaces and scrolling the sidebar could stutter",
      ],
    },
  },
  {
    version: "0.1.16",
    date: "2026-10-28",
    title: "A smoother Cra",
    // no clip: speed and fixes; nothing on screen looks different
    summary:
      "Switching tabs, opening and closing them, hiding the sidebar and resizing the window all take far less work now, so Cra keeps up with you instead of stuttering. Escape takes a video out of fullscreen again, and a tab you moved to a second window keeps its page when you close that window.",
    highlights: [
      {
        title: "Less waiting after every click",
        body: "Cra used to do a lot of work after each tab switch: save your whole archive, redraw every row in the sidebar and resize pages you couldn’t see. Now it saves in the background, redraws only the rows that changed and leaves hidden pages alone until you open them. Switching tabs holds Cra up about half as long as before, and showing or hiding the sidebar about a fifth as long.",
      },
      {
        title: "Smoother sidebar and window resizing",
        body: "When the sidebar slides in or out, the page takes its new size once and moves with its card, instead of being laid out again on every frame. Resizing the window with many tabs open no longer stalls on the tabs you can’t see.",
      },
      {
        title: "No more hiccups after a passkey sign-in",
        body: "Once a site asked for a passkey, the browser engine checked your paired Bluetooth devices twice a second, holding Cra up for a moment each time, so pages could stutter while you scrolled. Cra now remembers the answer for a few seconds. Signing in with a passkey on your phone works as before.",
      },
      {
        title: "Escape leaves fullscreen video",
        body: "Pressing Escape didn’t take a video out of fullscreen; you had to use the video’s own button. Now it does, in Little Windows too.",
      },
    ],
    changes: {
      added: [],
      changed: [
        "Cra saves your sidebar and archive in the background, and the archive only when it changed",
        "Pages in tabs you can’t see are resized when you open them, not every time the window changes",
        "The sidebar redraws only the rows that changed",
        "The page moves with the sidebar animation instead of being laid out on every frame",
      ],
      fixed: [
        "Escape didn’t take a video out of fullscreen",
        "Closing a second window reloaded the tabs you had moved there",
        "Pages could stutter after a site asked for a passkey",
        "Cra could crash while quitting",
      ],
    },
  },
  {
    version: "0.1.15",
    date: "2026-10-28",
    title: "Make Cra’s icon your own",
    summary:
      "Pick a different app icon for Cra, or use any image you like. The New Tab button can sit above your tabs, a reopened tab goes back into the folder it came from, and Cra can now import from Helium. Scrolling no longer stops dead after you swipe between spaces.",
    highlights: [
      {
        title: "Choose Cra’s icon",
        body: "Settings ▸ General ▸ App Icon has three icons to choose from (Segments, Midnight and Mono), or use an image of your own: click Choose Image… or drop it on Custom. Cra sizes it to match the other icons in the Dock, whether it’s a finished app icon, a logo or a photo, and the Dock keeps it after Cra quits.",
        media: {
          src: "/releases/0.1.15/app-icon.png",
          alt: "Settings ▸ General with the new App Icon section: Segments, Midnight, Mono and a Custom tile",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "The New Tab button can lead your tabs",
        body: "Turn on Settings ▸ Tabs ▸ Show the New Tab button above tabs and + New Tab sits at the top of Today, right under your pinned tabs, instead of after your last tab. Dragging a tab above your first tab still puts it at the top.",
        media: {
          src: "/releases/0.1.15/new-tab-button.png",
          alt: "The sidebar with + New Tab above the Today tabs, just under the pinned tabs",
          width: 520,
          height: 600,
          density: 1.5,
        },
      },
      {
        title: "Reopened tabs go back into their folder",
        body: "⇧⌘T and the archive in the Library used to put a closed tab back in Today or at the end of your pinned tabs. Now it goes back into the folder it was closed from, in its old place, as long as that folder is still there. A pull request you closed from a GitHub live folder comes back into the live folder.",
      },
      {
        title: "Import from Helium",
        body: "Helium joins the browsers Cra can import from: tabs, bookmarks, history, passwords, sign-ins and extensions, like the other Chromium browsers.",
      },
      {
        title: "Scrolling after a space swipe",
        body: "After you swiped between spaces, scrolling a page could stop dead the moment you lifted your fingers instead of gliding to a stop. Every new scroll now starts fresh.",
      },
    ],
    changes: {
      added: [
        "Choose Cra’s app icon, or use your own image, in Settings ▸ General ▸ App Icon",
        "Show the New Tab button above tabs, in Settings ▸ Tabs",
        "Import from Helium",
        "Help menu links: Cra Help, Release Notes, Report an Issue and Support Cra",
      ],
      changed: [
        "⇧⌘T and the archive put a tab back into the folder it was closed from, live folders too",
        "Live folders show the author under your own pull requests as well as other people’s",
      ],
      fixed: [
        "Scrolling a page could stop dead after swiping between spaces",
        "A Little Window’s page covered the window’s edge, and its corners didn’t match the window’s",
      ],
    },
  },
  {
    version: "0.1.14",
    date: "2026-10-27",
    title: "The Library moves into the sidebar",
    summary:
      "The Library opens in the sidebar like Arc’s, web pages run in Chromium’s sandbox, passkeys work with Touch ID, and there are new settings for HTTPS-only browsing and sleeping tabs. GitHub live folders arrive, and extension popups no longer get stuck open.",
    highlights: [
      {
        title: "The Library opens in the sidebar",
        body: "The Library button, ⇧⌘L and View Archive now turn the sidebar into the Library instead of opening a separate window, so it can’t get lost behind the browser. Pick Downloads or Archived Tabs on the left, and leave with the back arrow or Esc. ⇧⌘J opens Downloads directly.",
        media: {
          src: "/releases/0.1.14/library.mp4",
          poster: "/releases/0.1.14/library.jpg",
          alt: "Opening the Library from the sidebar, switching to Archived Tabs and going back with the arrow",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Web pages run in a sandbox",
        body: "Cra now runs pages, video, network and storage in Chromium’s macOS sandbox, as Chrome does. If a page finds a way to break the engine, it is still walled off from your files and the rest of your Mac.",
      },
      {
        title: "Passkeys with Touch ID",
        body: "Sites that offer passkeys can now save one in Cra, and you sign in with Touch ID instead of a password. Passkeys on your phone (scan the QR code) and hardware security keys work too. Using passkeys from iCloud Keychain is waiting on Apple’s approval.",
      },
      {
        title: "Always use secure connections",
        body: "Turn this on in Settings ▸ Privacy and Cra loads every site over HTTPS. When a site doesn’t support it, Cra asks before opening the insecure page.",
        media: {
          src: "/releases/0.1.14/https-only.png",
          alt: "Settings ▸ Privacy with the new Always use secure connections switch",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Sleeping tabs",
        body: "Settings ▸ Tabs can now put tabs to sleep when you haven’t looked at them for 15 minutes to 12 hours. A sleeping tab frees its memory and reloads when you open it. Tabs playing sound, recording, in Picture in Picture or holding something you typed stay awake. It’s off until you turn it on.",
        media: {
          src: "/releases/0.1.14/tab-sleep.png",
          alt: "Settings ▸ Tabs with the new Sleep tabs I haven’t looked at in option",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "GitHub live folders",
        body: "Right-click the sidebar or the space’s name and choose New GitHub Live Folder. The folder fills itself with your open pull requests and review requests, using the GitHub account you’re signed in to in that space, and keeps them up to date.",
        media: {
          src: "/releases/0.1.14/live-folders.mp4",
          poster: "/releases/0.1.14/live-folders.jpg",
          alt: "Right-clicking the space’s name, choosing New GitHub Live Folder, the Pull Requests folder filling with pull requests and opening one",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Extension popups close when you click away",
        body: "An extension’s popup, such as a password manager’s, could stay open after you clicked elsewhere. It now closes when you click another part of Cra or switch apps.",
      },
    ],
    changes: {
      added: [
        "Save passkeys on your Mac and sign in with Touch ID",
        "Always use secure connections (HTTPS-only) in Settings ▸ Privacy",
        "Sleep tabs you haven’t looked at for a while, in Settings ▸ Tabs",
        "GitHub live folders: New GitHub Live Folder on a space",
        "Check for Updates button and the time of the last check in Settings ▸ Advanced",
        "Middle-click a tab in the sidebar to close it",
      ],
      changed: [
        "The Library opens in the sidebar instead of its own window; ⇧⌘J opens Downloads",
        "Web pages, video, network and storage run in Chromium’s macOS sandbox",
        "A tab open in two windows stays put in both; the window you aren’t using shows a still of the page until you come back to it",
      ],
      fixed: [
        "Extension popups could stay open after clicking elsewhere",
        "⌘W on two pinned tabs in a row could hand the selection back and forth",
        "The Library button showed downloads on hover but opened the archive on click",
      ],
    },
  },
  {
    version: "0.1.13",
    date: "2026-10-27",
    title: "Drag your spaces into order",
    summary:
      "The space buttons at the bottom of the sidebar are bigger and easier to hit, a slightly shaky click no longer drags the whole window, and you can drag a space sideways to reorder it, like in Arc.",
    highlights: [
      {
        title: "Switching spaces no longer drags the window",
        body: "If the mouse moved a little while you clicked a space, Cra could drag the whole window instead of switching. Each space now has a wide button, like Arc’s, that lights up when you point at it or press it, and a press there never moves the window.",
        media: {
          src: "/releases/0.1.13/space-buttons.mp4",
          poster: "/releases/0.1.13/space-buttons.jpg",
          alt: "Pointing at the space buttons lights each one up",
          width: 520,
          height: 560,
          density: 1.5,
        },
      },
      {
        title: "Reorder spaces by dragging",
        body: "Press a space at the bottom of the sidebar and drag it left or right. The other spaces slide out of the way, and Cra remembers the new order.",
        media: {
          src: "/releases/0.1.13/reorder-spaces.mp4",
          poster: "/releases/0.1.13/reorder-spaces.jpg",
          alt: "Dragging a space button to the right; the other spaces slide out of the way",
          width: 520,
          height: 560,
          density: 1.5,
        },
      },
      {
        title: "Smoother tab switcher previews",
        body: "Taking a tab’s preview for the tab switcher could make the page flash shrunk into its corner for a moment after switching tabs or loading a page. Previews are now taken without touching the page.",
      },
    ],
    changes: {
      added: [
        "Drag a space sideways at the bottom of the sidebar to reorder your spaces",
      ],
      changed: [
        "Space buttons are wider, like Arc’s, and show a background when you point at them or press them",
      ],
      fixed: [
        "Clicking a space while the mouse moved slightly dragged the whole window",
        "Pages briefly flashed shrunk into their corner after switching tabs or loading a page",
      ],
    },
  },
  {
    version: "0.1.12",
    date: "2026-10-27",
    title: "Downloads that outlive their tab",
    summary:
      "Closing a tab no longer cancels its downloads, download notices can be dismissed, and the page now meets the toolbar with a straight edge again.",
    highlights: [
      {
        title: "Downloads keep going when you close their tab",
        body: "Closing the tab that started a download used to cancel it. Cra now keeps the download running in the background until it finishes, like Chrome does. Quitting Cra still stops everything.",
      },
      {
        title: "Dismiss download notices",
        body: "Each download notice has a close button. Closing it only hides the notice; the download carries on, and the Library still lists it. A notice also no longer gets stuck on “in progress” after its download has ended.",
        media: {
          src: "/releases/0.1.12/dismiss-notice.mp4",
          poster: "/releases/0.1.12/dismiss-notice.jpg",
          alt: "Closing a download notice with its close button",
          width: 1200,
          height: 500,
        },
      },
      {
        title: "No more notch under the toolbar",
        body: "The page’s top corners were rounded, which left a small notch where the toolbar meets the page. The page now meets the toolbar with a straight edge.",
      },
    ],
    changes: {
      added: [
        "A close button on download notices",
      ],
      changed: [
        "Closing a tab no longer cancels its downloads; they finish in the background",
      ],
      fixed: [
        "A small notch where the toolbar meets the page (the page’s top corners were rounded)",
        "Download notices could stay “in progress” after the download ended",
      ],
    },
  },
  {
    version: "0.1.11",
    date: "2026-10-27",
    title: "Your passwords, locked in your Keychain",
    summary:
      "Two security fixes, both reported by Rainatsu: Cra’s saved passwords and cookies are now protected by your Mac’s Keychain, and web pages can no longer run Cra’s scripting commands. Also new: more windows, incognito windows, profiles, the tab switcher and Arc’s downloads.",
    highlights: [
      {
        title: "Passwords and cookies protected by your Keychain",
        body: "Cra encrypted saved passwords and cookies with a key every copy of Cra shared, so anyone who could read your Cra folder could decrypt them, including passwords you imported from Chrome or Arc. They are now encrypted with a secret of Cra’s own in your Mac’s Keychain (“Cra Safe Storage”). The first time you open this version, Cra moves everything over before it starts. You stay signed in, and there is no password prompt. Reported by Rainatsu.",
      },
      {
        title: "cra:// links are locked down",
        body: "A page could open a cra:// link in a new tab and run Cra’s testing commands with one click: open local files, press keys, or send DevTools commands. Pages can no longer reach cra:// at all, and links from other apps only open the command bar or an http(s) page. The full scripting commands stay available from the shell after running defaults write dk.kildahl.cra scriptingURLs -bool YES. Reported by Rainatsu.",
      },
      {
        title: "More windows, and incognito",
        body: "⌘N opens another window on the space you’re in, and ⇧⌘N opens an incognito window whose tabs are never saved. A tab moves between windows without reloading. Closing the last window keeps Cra as it was, so a Dock click brings it back.",
        media: {
          src: "/releases/0.1.11/incognito.jpg",
          alt: "An incognito window, dark with its own Incognito space",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Profiles",
        body: "Settings ▸ Profiles lists your profiles and how many spaces use each. Create one there, then pick it for a space in Edit Space to keep its sign-ins and cookies apart.",
        media: {
          src: "/releases/0.1.11/profiles.png",
          alt: "Settings ▸ Profiles listing the Default profile and the spaces that use it",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Tab switcher",
        body: "Hold ⌃ and press Tab to flip through your five most recent tabs in the space, with a preview of each, like ⌘Tab for apps. Release ⌃ to switch, or press Esc to stay.",
        media: {
          src: "/releases/0.1.11/tab-switcher.mp4",
          poster: "/releases/0.1.11/tab-switcher.jpg",
          alt: "Holding Control and pressing Tab flips through previews of recent tabs",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Arc’s downloads",
        body: "A download flies into a bin on the Library button, and hovering the button shows your recent downloads. Chrome’s hidden download popup no longer swallows your next click.",
        media: {
          src: "/releases/0.1.11/downloads.mp4",
          poster: "/releases/0.1.11/downloads.jpg",
          alt: "A download flies into the Library button; hovering the button lists recent downloads",
          width: 1520,
          height: 968,
        },
      },
    ],
    changes: {
      added: [
        "New Window (⌘N) and New Incognito Window (⇧⌘N)",
        "Profiles in Settings; each space can use its own profile",
        "Tab switcher on ⌃Tab",
        "Download animation and a recent-downloads list on the Library button",
        "Arc’s tooltips across the sidebar, toolbar, Site Control Center and Picture in Picture",
        "Pinned tabs: “Close and Keep Pinned” on the current tab, “Archive this tab” on the others",
        "An Unmute button on muted tabs and a dot on tabs using your camera or microphone",
      ],
      changed: [
        "Passwords and cookies are encrypted with Cra’s own secret in your Keychain; existing ones move over at first launch (reported by Rainatsu)",
        "Links from other apps reach only cra://commandbar, cra://dismiss and cra://open with an http(s) URL; the other scripting commands need the scriptingURLs setting",
        "Opening a new download now closes an older Cra that was still running in the background, so you always get the version you just installed",
      ],
      fixed: [
        "Saved passwords and cookies, imported ones included, were encrypted with a key anyone could look up (reported by Rainatsu)",
        "Web pages could run cra:// scripting commands through a new tab or popup (reported by Rainatsu)",
        "Video fullscreen left an empty desktop behind in Mission Control",
        "Chrome’s invisible download popup swallowed the next click after a download",
      ],
    },
  },
  {
    version: "0.1.10",
    date: "2026-10-26",
    title: "Air Traffic Control",
    summary:
      "Cra moves to Chromium 156 with its latest security fixes, 1Password works properly, and two Arc favourites arrive: Air Traffic Control for links from other apps, and the Site Control Center.",
    highlights: [
      {
        title: "Chromium 156",
        body: "Cra now runs on Chromium 156, the current version with all its security fixes. Video keeps playing everywhere, and Cra checks every day for the next Chromium update.",
      },
      {
        title: "1Password and other password managers",
        body: "1Password’s inline menu opens, its sign-in goes through, and its own windows stay windows. Extensions now see Cra’s tabs as normal browser windows, the way they do in Chrome.",
      },
      {
        title: "Air Traffic Control",
        body: "Choose where links from other apps open: send Google Meet to your work space, everything else to a Little Window. Find it in Settings ▸ Tabs ▸ Links. Your Arc routes come along when you import.",
        media: {
          src: "/releases/0.1.10/air-traffic-control.png",
          alt: "Air Traffic Control in Settings: a route that opens meet.google.com links in the most recent space, and Little Window as the default",
          width: 1520,
          height: 994,
        },
      },
      {
        title: "Site Control Center",
        body: "The sliders button at the end of the toolbar holds quick actions, your extensions (pin the ones you use to the toolbar) and the site’s settings, like in Arc.",
      },
      {
        title: "Extension popups you can move",
        body: "An extension’s popup opens in a small window under the toolbar. Drag it somewhere else and it opens there next time.",
      },
    ],
    changes: {
      added: [
        "Air Traffic Control: route links from other apps to a space or a Little Window",
        "Site Control Center in the toolbar and the address pill",
        "Import from Zen: spaces, Essentials, pinned tabs and folders",
        "Favorites: tile colours and custom icons",
        "Drag several selected tabs at once",
      ],
      changed: [
        "Chromium 156 (from 154), with the latest security fixes",
        "Extension popups open in a window you can move",
        "Windows that extensions open (sign-in, approvals, 1Password) stay windows instead of becoming tabs",
      ],
      fixed: [
        "1Password’s inline menu did not open and its sign-in was refused",
        "A sign-in or payment popup that closes itself now closes its tab",
        "A background tab could stay visible over the current one",
        "ChatGPT’s computer use took over Cra instead of Chrome",
        "Dark favicons such as GitHub’s disappeared on dark favorite tiles",
      ],
    },
  },
  {
    version: "0.1.9",
    date: "2026-10-26",
    title: "Favorites per space",
    summary:
      "Each space has its own favorites, sites you imported keep you signed in after a restart, find in page shows how many matches there are, and the Local Network prompt says what it is for.",
    highlights: [
      {
        title: "Favorites for each space",
        body: "Favorites no longer follow you into every space: work and personal can each have their own. Your current favorites are kept in every space, so nothing disappears. Importing from Arc puts each profile’s favorites in its own spaces.",
        media: {
          src: "/releases/0.1.9/favorites-per-space.mp4",
          poster: "/releases/0.1.9/favorites-per-space.jpg",
          alt: "The favorites at the top of the sidebar change as you switch spaces",
          width: 516,
          height: 700,
          density: 1.5,
        },
      },
      {
        title: "Stay signed in after importing",
        body: "Sites whose sign-in came over in the import could sign you out every time Cra restarted. Cra now fixes those saved sign-ins once when it starts, and new imports no longer cause it.",
      },
      {
        title: "Find in page counts matches",
        body: "The find bar shows which match you are on and how many there are, like “2/7”, and clicking the page while it is open works as usual.",
        media: {
          src: "/releases/0.1.9/find-count.mp4",
          poster: "/releases/0.1.9/find-count.jpg",
          alt: "The find bar shows how many matches there are and which one you’re on",
          width: 1300,
          height: 900,
        },
      },
      {
        title: "The Local Network prompt explains itself",
        body: "The first time a site uses WebRTC, the technology behind video calls, Chromium hides your Mac’s local IP address behind a random name it announces on your network, and macOS asks first. The prompt used to show no reason. Now it does. Cra never scans your network on its own.",
      },
    ],
    changes: {
      added: ["Match count in find in page"],
      changed: [
        "Favorites belong to each space; existing favorites are kept in every space",
        "Arc import brings each profile’s favorites into its spaces",
        "The Local Network permission prompt says what the access is for",
      ],
      fixed: [
        "Signed out of imported sites after every restart",
        "A thin light line along dark site toolbars",
      ],
    },
  },
  {
    version: "0.1.8",
    date: "2026-10-26",
    title: "Video everywhere",
    summary:
      "Videos on X, Instagram, Reddit and news sites play: Cra now runs its own build of Chromium with the H.264 and AAC codecs. Extensions install straight from the Chrome Web Store, and sharing a tab in a video call can include its sound.",
    highlights: [
      {
        title: "Videos play",
        body: "Many sites showed “The media could not be played” because the Chromium engine Cra used left out the H.264 and AAC codecs most web video is made with. Cra now ships its own engine build with them, so video on X, Instagram, Reddit and news sites plays like it does in Chrome.",
      },
      {
        title: "Install extensions from the Chrome Web Store",
        body: "“Add to Chrome” works: the extension installs, starts right away and shows up in the Extensions menu and in Settings. Installing from the store used to make Cra quit.",
      },
      {
        title: "Share a tab with its sound",
        body: "When a site asks to share your screen, Cra shows Chrome’s picker, so you can share a single tab, a window or the whole screen, with the tab’s audio switched on. Before, Cra shared the entire screen.",
      },
    ],
    changes: {
      added: ["H.264, AAC and HEVC video and audio", "Chrome’s screen sharing picker, with “Share tab audio”"],
      changed: ["Extensions installed from the Chrome Web Store appear in the Extensions menu and Settings"],
      fixed: [
        "“The media could not be played” on X, Instagram and other sites using MP4 or HLS video",
        "Installing an extension from the Chrome Web Store made Cra quit",
        "A blank Google new tab opened after installing an extension",
      ],
    },
  },
  {
    version: "0.1.7",
    date: "2026-10-26",
    title: "Work sign-ins",
    summary:
      "Company single sign-on and password-protected sites work: Cra uses your Mac’s work login where your IT allows it, and asks for a username and password where a site needs one.",
    highlights: [
      {
        title: "Single sign-on at work",
        body: "If your company signs you in through Windows Integrated Authentication (ADFS and similar), Cra now uses your Mac’s Kerberos login for the servers your IT department has allowed for Chrome or Edge, so those sign-ins go through without a password.",
      },
      {
        title: "Password prompts are back",
        body: "Sites and intranet pages that ask for a username and password showed “Cra can’t reach this page”. They now show a sign-in dialog, and Cra offers to save the password afterwards.",
      },
    ],
    changes: {
      added: ["Kerberos single sign-on for the servers allowed in your Chrome or Edge policy (AuthServerAllowlist)"],
      changed: [],
      fixed: ["Sites that ask for a username and password failed with ERR_INVALID_AUTH_CREDENTIALS instead of showing a sign-in dialog"],
    },
  },
  {
    version: "0.1.6",
    date: "2026-10-26",
    title: "Drag and drop that works",
    summary:
      "Dragging tabs and folders works everywhere in the sidebar again: the window no longer moves with the drag, long lists scroll as you drag, and items can be carried into another space.",
    highlights: [
      {
        title: "Drags stay with the tab",
        body: "Pressing a tab or folder in a long sidebar could drag the whole window along with it, so nothing landed where you aimed. Now the press always picks up the item and the window stays put.",
      },
      {
        title: "The list scrolls while you drag",
        body: "Hold a dragged tab near the top or bottom of the sidebar and the list scrolls, so Today and folders far down a long pinned list are within reach.",
        media: {
          src: "/releases/0.1.6/list-scrolls.mp4",
          poster: "/releases/0.1.6/list-scrolls.jpg",
          alt: "Dragging a tab towards the bottom of the sidebar scrolls the list",
          width: 1100,
          height: 1400,
        },
      },
      {
        title: "Move tabs and folders between spaces",
        body: "Hold a dragged tab or folder over a space’s icon at the bottom of the sidebar and Cra switches to that space, so you can drop it exactly where you want it, new spaces included.",
        media: {
          src: "/releases/0.1.6/move-between-spaces.mp4",
          poster: "/releases/0.1.6/move-between-spaces.jpg",
          alt: "Dragging a tab onto another space’s button switches to that space and drops the tab there",
          width: 1100,
          height: 1400,
        },
      },
    ],
    changes: {
      added: ["Hovering a dragged item over a space’s icon switches to that space"],
      changed: ["The sidebar scrolls while a drag is held near its top or bottom edge"],
      fixed: [
        "Dragging a tab or folder could move the window instead",
        "With pinned tabs collapsed, tabs dragged within Today disappeared into the pinned list",
      ],
    },
  },
  {
    version: "0.1.5",
    date: "2026-10-26",
    title: "Sign in with Google",
    summary:
      "Google sign-in works again instead of saying the browser may not be secure, and a click on a space’s name folds its pinned tabs away, as in Arc.",
    highlights: [
      {
        title: "Sign in with Google",
        body: "Google refused to sign you in, saying “This browser or app may not be secure”. Pages could see an automation flag that Cra set for its extension buttons. They no longer see it, so Google accounts sign in like in any other browser.",
      },
      {
        title: "Collapse pinned tabs",
        body: "Click a space’s name to fold away its pinned tabs and click again to bring them back. The pinned tab you are on stays visible. The space menu has moved to a right-click, with Collapse and Expand Pinned Tabs at the top.",
        media: {
          src: "/releases/0.1.5/collapse-pinned.mp4",
          poster: "/releases/0.1.5/collapse-pinned.jpg",
          alt: "Clicking the space name collapses the pinned tabs, keeping the open tab visible, and clicking again expands them",
          width: 520,
          height: 1100,
        },
      },
    ],
    changes: {
      added: ["Click a space’s name to collapse or expand its pinned tabs"],
      changed: ["The space menu opens with a right-click on the space’s name"],
      fixed: ["Google sign-in said “This browser or app may not be secure”"],
    },
  },
  {
    version: "0.1.4",
    date: "2026-10-26",
    title: "Copy, paste and clean corners",
    summary:
      "Copy and paste work in pages again, extensions from the Chrome Web Store show up in Settings, and the rounded page no longer has a light rim at its corners.",
    highlights: [
      {
        title: "Copy and paste in pages",
        body: "⌘C, ⌘V, ⌘X, ⌘A and ⌘Z reach the page again. Keys a page doesn’t use itself now go through the Edit menu, just like in any other Mac app.",
      },
      {
        title: "Web Store extensions in Settings",
        body: "Extensions you add from the Chrome Web Store are listed in Settings ▸ Extensions next to the ones you imported, and Remove… opens Chrome’s own page for them.",
      },
      {
        title: "Arrow through the command bar",
        body: "Moving through results with the arrow keys fills the field with the selected row, as in Arc and Chrome: the address for pages, the query for searches.",
        media: {
          src: "/releases/0.1.4/command-bar-arrows.mp4",
          poster: "/releases/0.1.4/command-bar-arrows.jpg",
          alt: "⌘T opens the command bar with five recent pages; the down arrow moves through Apple, Hypertext, Color theory and Notion, filling the field with each one’s address, the up arrow goes back to Color theory, and Escape closes the bar",
          width: 1100,
          height: 700,
          density: 1,
        },
      },
    ],
    changes: {
      added: ["Extensions installed from the Chrome Web Store are listed in Settings ▸ Extensions"],
      changed: [
        "Arrowing through command bar results shows the selected row in the field",
        "Screen sharing opens Chrome’s picker for a tab, window or screen, with tab audio",
      ],
      fixed: [
        "⌘C, ⌘V, ⌘X, ⌘A and ⌘Z did nothing in some pages",
        "A light rim around the page’s rounded corners, most visible on dark pages",
        "With the toolbar hidden, the page’s top corners were square instead of rounded",
      ],
    },
  },
  {
    version: "0.1.3",
    date: "2026-10-26",
    title: "Extensions that reach their apps",
    summary:
      "The first update the updater delivers by itself. Password managers and other extensions that talk to a desktop app now connect, the address bar sits at the top of the sidebar like Arc’s, and setup lets you choose where it goes.",
    highlights: [
      {
        title: "Extensions that talk to their app",
        body: "1Password, Bitwarden, Claude, Notion and other extensions that work with a desktop app now find it. Cra picks up the connections those apps set up for your other browsers, every time it starts.",
      },
      {
        title: "The address bar in the sidebar",
        body: "As in Arc, the toolbar above the page is off by default: the URL sits in a pill at the top of the sidebar, with back, forward and reload beside the sidebar toggle, and your pinned extensions and Copy Link in the pill. ⇧⌘D brings the toolbar back.",
        media: {
          src: "/releases/0.1.3/sidebar-address-bar.mp4",
          poster: "/releases/0.1.3/sidebar-address-bar.jpg",
          alt: "Hiding the toolbar moves the address and the page controls into the sidebar",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Make it yours",
        body: "A new setup step picks your theme colour and where the address bar goes, in the sidebar or in a toolbar above the page, with a live preview of the window.",
      },
    ],
    changes: {
      added: ["Setup step for theme colour and address bar placement, with a live preview", "Pinned extensions and Copy Link in the sidebar’s URL pill"],
      changed: [
        "The toolbar is off by default, like Arc; settings from 0.1.0 follow Arc’s own View ▸ Show Toolbar once",
        "The import screen fits up to eight categories",
      ],
      fixed: [
        "Extensions that talk to a desktop app (1Password, Bitwarden and others) could not reach it",
        "About Cra showed a fixed version number instead of the real one",
        "The import screen’s notes could run into the category tiles",
      ],
    },
  },
  {
    version: "0.1.2",
    date: "2026-10-26",
    title: "Notarized, and it updates itself",
    summary:
      "Cra is now signed and notarized by Apple, opens from a proper installer window, and keeps itself up to date. Download, drag to Applications, done.",
    highlights: [
      {
        title: "Signed and notarized",
        body: "Every build carries Cra’s Developer ID and Apple’s notarization ticket, so the download opens like any other Mac app. No more trip to Privacy & Security to click Open Anyway.",
      },
      {
        title: "Automatic updates",
        body: "Cra checks for a new version every 8 hours, downloads it in the background and installs it when you quit, or restarts into it on its own while you are away. Check for Updates… is in the Cra menu, and Settings ▸ Advanced turns it off.",
      },
      {
        title: "A real installer window",
        body: "Cra.dmg opens to a drag-to-install window: Cra on the left, Applications on the right, nothing else to read.",
      },
    ],
    changes: {
      added: [
        "Automatic updates with Sparkle 2: background checks every 8 hours, install on quit or restart while idle, signed with EdDSA",
        "Cra menu ▸ Check for Updates… and Settings ▸ Advanced ▸ Automatically update Cra",
        "Drag-to-install DMG window",
      ],
      changed: ["Builds are signed with a Developer ID and notarized by Apple", "Copies of 0.1.0 and 0.1.1 update once by hand: download Cra.dmg again or rerun the install line"],
      fixed: [],
    },
  },
  {
    version: "0.1.1",
    date: "2026-10-25",
    title: "Quit fix",
    summary: "A same-day fix for Cra hanging on quit.",
    highlights: [{ title: "Quitting no longer hangs", body: "Cra hangs up its DevTools connection before quitting, so ⌘Q closes it straight away." }],
    changes: { added: [], changed: [], fixed: ["Quitting could hang while the DevTools connection was open"] },
  },
  {
    version: "0.1.0",
    date: "2026-10-25",
    title: "Early access",
    summary:
      "The first public build of Cra: a native sidebar around a Chromium engine, with the parts of Arc worth keeping and nothing else.",
    highlights: [
      {
        title: "Spaces, pinned tabs and Today",
        body: "Every space has its own pinned tabs, a Today list for the tabs you open along the way, a colour theme and an emoji. Favorites sit in a grid at the top and follow you across spaces.",
        media: {
          src: "/releases/0.1.0/spaces.mp4",
          poster: "/releases/0.1.0/spaces.jpg",
          alt: "Switching between four spaces in Cra; each has its own colours, favorites, pinned tabs and Today list",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "A command bar that learns",
        body: "⌘T searches open tabs, the archive, history, a bundled list of popular domains and every action in the app. It remembers what you pick for each query, so your choice climbs to the top next time.",
        media: {
          src: "/releases/0.1.0/command-bar.mp4",
          poster: "/releases/0.1.0/command-bar.jpg",
          alt: "⌘T opens the command bar over crabrowser.app; typing “web b” keeps five rows: the search, Web browser marked Switch to Tab, Arc (web browser) in the Reading space and two search suggestions. The arrows fill the field with each row’s address, and Return on Arc (web browser) switches to the Reading space",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Split view",
        body: "⌃⇧= opens another page beside the current one, up to four panes. Drag the gaps to resize, flip between side by side and stacked, and the split stays in the sidebar like any tab.",
        media: {
          src: "/releases/0.1.0/split-view.mp4",
          poster: "/releases/0.1.0/split-view.jpg",
          alt: "Adding a split view and opening Wikipedia in the new pane next to the current page",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Little Windows",
        body: "Links from other apps open in a small window with no sidebar. Close it and the page goes to the archive; press ⌘O and it moves into a space with the page still live. ⌥⌘N opens an empty one.",
        media: {
          src: "/releases/0.1.0/little-windows.mp4",
          poster: "/releases/0.1.0/little-windows.jpg",
          alt: "A link opens in a Little Window, which is then moved into the sidebar as a tab",
          width: 1520,
          height: 968,
        },
      },
      {
        title: "Picture in Picture",
        body: "Pop a video out into a floating window with play, pause and 15-second skips. Leave a tab while a video plays and it pops out on its own; come back and it returns.",
      },
      {
        title: "Extensions and a built-in blocker",
        body: "Chrome extensions install from the Chrome Web Store or an unpacked folder and live in a menu in the toolbar. Ads and trackers from more than 22,000 known domains are blocked out of the box.",
      },
      {
        title: "Import from any browser",
        body: "A guided import brings spaces, tabs, folders, favorites, passwords, sign-ins and extensions from Arc, Chrome, Brave, Edge, Opera and Vivaldi, bookmarks and open tabs from Firefox and Zen, and bookmarks and passwords from a Safari export. Your most visited sites are offered as pinned tabs.",
      },
      {
        title: "Tabs that clean up after themselves",
        body: "Today tabs archive after 12 hours by default, or 24 hours, 7 days or 30 days, or switched off. Closed tabs land in a searchable archive. ⌘Y opens it.",
      },
      {
        title: "Built for scripting",
        body: "The cra:// scheme runs any action, opens the command bar with text, opens URLs in the background or in a Little Window, and imports headlessly, so the app can be driven from a shell.",
      },
    ],
    changes: {
      added: [
        "Sidebar with favorites grid, pinned tabs, Today list, folders and a space dock",
        "Spaces with colour themes, emoji, per-space pinned and Today containers",
        "Floating sidebar: with the sidebar hidden, touch the window’s left edge to slide it in",
        "Command bar (⌘T, ⌘L) over tabs, archive, history, popular domains and actions, with learned ranking",
        "Split view with up to four panes, resizable and horizontal or vertical (⌃⇧=, ⌃⇧-)",
        "Little Windows for links from other apps, promoted into a space with ⌘O (⌥⌘N for an empty one)",
        "Picture in Picture, by hand or automatically when leaving a tab with a playing video",
        "Chrome extensions from the Chrome Web Store or an unpacked folder, with a toolbar menu and pinning",
        "Ad and tracker blocking from a list of more than 22,000 domains, on by default",
        "Import from Arc, Chrome, Brave, Edge, Opera, Opera GX, Vivaldi, Chromium, Firefox, Zen and Safari, including passwords, sign-ins and extensions",
        "Archive with auto-archive after 12 hours, 24 hours, 7 days or 30 days, or switched off",
        "Library (⇧⌘L), history (⌘Y) and downloads (⇧⌘J)",
        "Toolbar above the page with URL, copy link and DevTools, toggled with ⇧⌘D",
        "Per-site Developer Mode (⌃D): the full URL and developer controls in the toolbar",
        "Chrome DevTools docked beside the page, inspect element, JavaScript console and view source",
        "Settings window: General, Tabs, Privacy, Extensions, Shortcuts and Advanced",
        "Shortcut recorder in Settings with conflict warnings, Arc’s defaults out of the box",
        "Set as default browser, add to Dock and open at login from Settings",
        "cra:// URL scheme for actions, the command bar, opening URLs, Little Windows and dismissing overlays",
        "Search with Google, DuckDuckGo, Bing or Kagi",
      ],
      changed: [],
      fixed: [],
    },
  },
];

export const latest = releases[0];

/** What /release-notes shows: the newest release that isn't a hotfix. */
export const featured = releases.find((r) => !r.patchOf) ?? latest;

/** The hotfixes of a release, newest first. */
export const patchesOf = (release: Release) => releases.filter((r) => r.patchOf === release.version);

/**
 * A release's page slug: the version with dashes, then the title,
 * as in `0-1-37-back-to-where-the-link-came-from`. Retitling a shipped release
 * moves its page; /release-notes/<version> always finds it (next.config.ts).
 */
export function releaseSlug(release: Release): string {
  const title = release.title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${release.version.replaceAll(".", "-")}-${title}`;
}

/** The page for one release, by version. Unknown versions get the latest release. */
export function releasePath(version: string): string {
  const release = releases.find((r) => r.version === version);
  return release ? `/release-notes/${releaseSlug(release)}` : "/release-notes";
}

