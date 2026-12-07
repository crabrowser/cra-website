/**
 * The privacy page. Text in `backticks` renders as code and [label](href) as a link.
 * Every claim here was on the page before it was redrawn; change one only when the app
 * or the site changes, and move `updated` with it.
 */

export const privacyPage = {
  eyebrow: "Privacy",
  title: "Yours alone, on your Mac",
  lede: "Cra has no ads and no tracking, and it shares nothing about how you use it unless you turn that on. Here is exactly what it stores, what leaves your Mac and why.",
  description:
    "What Cra stores on your Mac, what leaves it, what you can choose to share, and how ad and tracker blocking works. No account, and nothing about how you use Cra shared unless you turn it on.",
  updated: "7 December 2026",

  short: {
    title: "The short version",
    items: [
      "Cra has no account. What you browse is never sent to Cra.",
      "To count its users, Cra sends a random ID once a day with its version and chip, and nothing else. One switch turns it off, along with everything else Cra sends. [How it works](#user-count).",
      "You can choose to share anonymous usage stats and crash reports to help improve Cra. They are off until you turn them on, and never include the sites you visit or anything that identifies you. [What they hold](#sharing).",
      "Your sidebar, archive and settings are plain files on your Mac.",
      "Pages you visit talk to the sites you visit, as in any browser. Searches and search suggestions go to the engine you chose.",
      "Ads and trackers are blocked by default, from a list that ships inside the app.",
      "This website sets no cookies. It counts visits with a self-hosted analytics script.",
    ],
  },

  stays: {
    title: "What stays on your Mac",
    intro: "Everything is under `~/Library/Application Support/Cra`.",
    files: [
      {
        term: "Sidebar and archive",
        body: "JSON files describing your spaces, pinned tabs, Today lists, favorites, folders and archived tabs, with timestamped copies as a local safety net.",
      },
      { term: "`keybindings.json`", body: "Your shortcut overrides." },
      { term: "`favicons`", body: "Site icons, received from the pages themselves while they load." },
      {
        term: "`Chromium`",
        body: "A standard Chrome-style profile for the engine: history, cookies, saved passwords, extensions, cache and site data for the pages you visit. Passwords and cookies are encrypted with a key kept in your macOS keychain, as Chrome does.",
      },
      { term: "`chromium.log`", body: "The engine’s log, useful when reporting a bug." },
    ],
    after: "Deleting the folder removes everything and resets Cra.",
  },

  leaves: {
    title: "What leaves your Mac",
    lede: "Each thing that goes out, and where it goes.",
    items: [
      {
        icon: "pages",
        tag: "The sites you visit",
        title: "Web pages",
        body: "Cra renders pages with Chromium, Chrome’s own engine. Sites see what they would see from Chrome, and their own privacy policies apply.",
      },
      {
        icon: "search",
        tag: "Your search engine",
        title: "Searches",
        body: "When you search from the command bar, the query goes to the engine chosen in Settings: Google by default, or DuckDuckGo, Bing or Kagi.",
      },
      {
        icon: "suggestions",
        tag: "Your search engine",
        title: "Suggestions",
        body: "As you type in the command bar, Cra sends what you’ve typed to your search engine to get suggestions, as Chrome and Arc do. You can turn this off in Settings → Advanced.",
      },
      {
        icon: "extensions",
        tag: "Google",
        title: "Extensions",
        body: "Installing from the Chrome Web Store talks to Google, as it does in Chrome. Each extension can see what its permissions allow, so install the ones you trust.",
      },
      {
        icon: "updates",
        tag: "GitHub",
        title: "Updates",
        body: "Every 8 hours Cra downloads its list of releases from GitHub, and new versions from there too. GitHub sees your IP address and the Cra version; Cra turns off the updater’s Mac profile. What changed is on the [release notes](/release-notes) page.",
      },
      {
        icon: "count",
        tag: "crabrowser.app",
        title: "User count",
        body: "Once a day, a random ID with the Cra version and the kind of chip, unless you turn it off. [What it holds](#user-count).",
      },
      {
        icon: "safe",
        tag: "Google, only on a match",
        title: "Safe Browsing",
        body: "Cra downloads Google’s lists of phishing and malware sites a few minutes after it starts and then once a day, and checks addresses against them on your Mac. Only when an address matches does it ask Google, sending the first bytes of the address’s hash, never the address itself, as Chrome does.",
      },
      {
        icon: "components",
        tag: "Google",
        title: "Engine components",
        body: "Chromium keeps a few parts of itself current from Google’s servers, as Chrome does: the list of revoked certificates, the Widevine module for protected video and similar data files. Those requests carry the engine and macOS versions, not your browsing. The [security page](/security#update-privacy) has the details.",
      },
    ],
  },

  userCount: {
    eyebrow: "User count",
    title: "One random ID, once a day",
    paragraphs: [
      "Once a day Cra sends this website, crabrowser.app, a random ID it made on your Mac the first time it ran, with the Cra version and whether the Mac has Apple silicon or Intel. That is how Cra counts how many people use it each day, week and month.",
      "It holds nothing about you, your Mac or what you do in Cra, and it is kept in Phantom, the analytics service [described below](#website), without your IP address.",
      "Deleting Cra’s data folder makes a new ID. Copies of Cra built from source, and test copies, never send it.",
      "To stop it, turn off Settings → Privacy → Send anonymous data to Cra. Cra then sends nothing about itself: no user count, no usage stats and no crash reports, whatever else you chose. Its Show What’s Sent button shows the exact check-in. Checking for updates keeps working.",
    ],
  },

  sharing: {
    eyebrow: "Off until you turn it on",
    title: "What you can choose to share",
    paragraphs: [
      "The last step of setting up Cra, and Settings → Privacy, offer to help improve Cra by sharing usage stats and crash reports. Both are off until you turn them on, and you can turn them off again at any time. Settings → Privacy → Send anonymous data to Cra, off, stops both along with the [user count](#user-count).",
      "Settings → Privacy → Show What’s Sent opens the next usage report exactly as it would go out.",
    ],
    stats: {
      title: "Usage stats",
      intro:
        "Usage stats go out once a day, so the number of reports each day says roughly how many people use Cra and which versions they run. Each report has a new random ID, so two reports can’t be tied together or to you. A report holds:",
      rows: [
        { term: "Versions", body: "The Cra version and build, and the macOS version (such as 26.7)." },
        { term: "Your Mac", body: "Apple silicon or Intel, and the amount of memory." },
        { term: "Rough counts", body: "How many spaces, profiles, tabs and extensions, as ranges such as “21–50”." },
        {
          term: "Changed settings",
          body: "The switches and choices in Settings you changed from the default, such as “Block cookie banners: on”. Never a site, a folder, a name or anything you typed.",
        },
      ],
    },
    crashes: {
      title: "Crash reports",
      intro:
        "When Cra or part of it crashes, macOS writes a crash report on your Mac. At the next launch Cra shows it and asks before sending it, unless you chose to send them automatically or never. “Show Report” in the dialog shows exactly what would go.",
      removedTitle: "Removed before anything leaves",
      removed: [
        "File paths",
        "Your user name and user ID",
        "The IDs macOS gives the Mac and its sessions",
        "Addresses, all but the site’s name",
      ],
      keptTitle: "What is left: what Cra was doing",
      kept: ["The error", "The code each thread was running", "The libraries loaded", "The Cra and macOS versions and Mac model"],
    },
    where: {
      title: "Where they go",
      items: [
        {
          icon: "checked",
          title: "Checked on arrival",
          body: "Both go to this website, crabrowser.app, which checks that a report holds only the fields above.",
        },
        {
          icon: "stored",
          title: "Kept apart",
          body: "Usage stats are kept in Phantom, the analytics service [described below](#website), apart from the website’s visits; crash reports in private storage at Vercel, where this site runs, in Frankfurt.",
        },
        { icon: "noip", title: "No IP address", body: "Your IP address is not stored with either. Nothing is sold, shared or used for ads." },
        { icon: "source", title: "Builds from source send nothing", body: "Copies of Cra built from source, and test copies, never send anything." },
      ],
    },
  },

  blocking: {
    eyebrow: "On by default",
    title: "Ad and tracker blocking",
    paragraphs: [
      "Settings → Privacy → Block ads and trackers is on by default. Cra cancels requests to more than 22,000 known ad and tracker domains, and their subdomains, unless the request belongs to the site you are on, so logins and a site’s own content keep working.",
      "The check happens on your Mac against a list bundled with the app; nothing about the pages you visit is sent anywhere to decide.",
    ],
    credit:
      "The list combines the [AdAway default blocklist](https://github.com/AdAway/adaway.github.io) (CC BY 3.0, by Kicelo, Dominik Schuermann and the AdAway contributors) and [Anudeep’s adservers list](https://github.com/anudeepND/blacklist) (MIT), reduced to bare domains.",
  },

  imports: {
    eyebrow: "Nothing is uploaded",
    title: "Imports",
    paragraphs: [
      "Importing reads the other browser’s files on your Mac and writes into Cra’s. Nothing is uploaded.",
      "To bring passwords and sign-ins from a Chromium browser such as Chrome, Arc or Dia, Cra asks macOS for that browser’s key in your keychain, and macOS asks you first. The data is decrypted on your Mac and encrypted again for Cra’s own profile.",
      "Firefox and Safari passwords come from a file you export yourself; Cra reads it once and does not keep a copy.",
    ],
  },

  iphone: {
    eyebrow: "Cra on iPhone",
    title: "The same rules on your phone",
    paragraphs: [
      "The iPhone app has no account either and shares nothing about how you use it. It renders pages with Safari’s engine, WebKit.",
    ],
    items: [
      {
        icon: "phone",
        title: "On the phone",
        body: [
          "Your tabs, archive, favorites and settings are files inside the app, with WebKit’s cookies and site data. Downloads go to Files ▸ On My iPhone ▸ Cra.",
          "Clear Browsing Data in App Settings empties the archive and the site data; deleting the app removes everything.",
        ],
      },
      {
        icon: "search",
        title: "Searches and suggestions",
        body: [
          "Searches go to the engine chosen in App Settings (Google by default, or Bing, DuckDuckGo, Ecosia, Perplexity or Kagi), and what you type goes to that engine for suggestions.",
          "Incognito sends nothing until you press Go.",
        ],
      },
      {
        icon: "sparkles",
        title: "Browse for Me and summaries",
        body: [
          "Browse for Me sends your question to DuckDuckGo for results and then loads the pages it reads, as if you opened them.",
          "Writing the answer page, summaries and Reader all happen on the phone, with Apple Intelligence’s on-device model; nothing is sent to an AI service. Without Apple Intelligence these features are hidden.",
        ],
      },
      { icon: "voice", title: "Voice search", body: "Turns speech into text on the phone, through Apple’s on-device speech recognition." },
      { icon: "cloud", title: "Spaces from your Mac", body: "Read from the copy your Mac keeps in your own iCloud Drive, and nowhere else." },
      { icon: "shield", title: "Blocking", body: "The same ad and tracker list as on the Mac ships inside the app and is applied on the phone." },
      {
        icon: "crash",
        title: "Crash reports",
        body: [
          "If you turn on Share With App Developers in iOS’s Analytics settings, Apple may send Cra’s developer crash reports.",
          "If you test beta builds in Apple’s TestFlight app, it may also send the feedback you choose to send. Apple’s terms cover what it collects.",
        ],
      },
    ],
  },

  website: {
    eyebrow: "crabrowser.app",
    title: "This website",
    lede: "The site sets no cookies and loads no third-party scripts. Fonts are served from Google Fonts.",
    items: [
      {
        icon: "chart",
        title: "Visits, counted by Phantom",
        body: [
          "Phantom is a small analytics service hosted by Cra’s developer, served from this domain. The script keeps a random visitor id in your browser’s local storage.",
          "It records the pages you view, how far down the home page you get, which download or App Store button you press, links you follow off the site, the site or campaign that sent you, your browser, operating system, language and screen size, and the country, region and city your IP address points to. The IP address itself is not stored.",
        ],
      },
      {
        icon: "split",
        title: "Two versions of some parts",
        body: "The site tries two versions of some of its parts (the picture at the top of the home page: the app drawn, or a recording of it; on an iPhone or iPad, which button comes first), each picked at random and remembered in your browser’s local storage, and records which ones you got and whether you then downloaded Cra or pressed a button, so the versions can be compared.",
      },
      {
        icon: "tag",
        title: "Links from the app",
        body: "Links in the app to this site, such as What’s new, carry a tag naming the button (`utm_source=cra-app`), so visits from the app can be counted; the tag says nothing about you, and the site removes it from the address bar. The app’s Star on GitHub and Sponsor Cra buttons pass through this site on their way to GitHub (crabrowser.app/go/…), so their clicks can be counted the same way: one count per click, with the button’s name and nothing else.",
      },
      {
        icon: "off",
        title: "Yours to stop",
        body: [
          "None of it is sold, shared or used for ads. Blocking the script, or clearing site data, stops or resets it.",
          "Apart from the daily [user count](#user-count), the app sends nothing to Phantom unless you choose to share usage stats ([above](#sharing)). Settings → Privacy → Send anonymous data to Cra stops both.",
        ],
      },
    ],
  },

  next: [
    { label: "Security", href: "/security" },
    { label: "Build from source", href: "/build" },
  ],
  changes: "If this page changes, the date at the top changes with it, and the [changelog](/changelog) says what moved.",
} as const;
