/**
 * Where each comparison's facts about the other browser come from, as read on the date in its `checked`.
 * Shown under "Where the facts come from" on its page.
 */
export const compareSources: Record<string, readonly { label: string; url: string }[]> = {
  "helium": [
    { "label": "github.com/imputnet/helium", "url": "https://github.com/imputnet/helium" },
    { "label": "helium.computer", "url": "https://helium.computer/" },
    { "label": "imput.net", "url": "https://imput.net/" },
    { "label": "github.com/imputnet/helium/releases", "url": "https://github.com/imputnet/helium/releases" },
    { "label": "github.com/imputnet/helium/releases/tag/0.22.6", "url": "https://github.com/imputnet/helium/releases/tag/0.22.6" },
    { "label": "github.com/imputnet/helium/releases/tag/0.22.2", "url": "https://github.com/imputnet/helium/releases/tag/0.22.2" },
    { "label": "github.com/imputnet/helium/tree/main/patches/helium", "url": "https://github.com/imputnet/helium/tree/main/patches/helium" },
    { "label": "github.com/imputnet/helium/blob/main/patches/ungoogled-\u2026", "url": "https://github.com/imputnet/helium/blob/main/patches/ungoogled-chromium/extensions-manifestv2.patch" },
    { "label": "github.com/imputnet/helium/blob/main/chromium/chrome/ut\u2026", "url": "https://github.com/imputnet/helium/blob/main/chromium/chrome/utility/importer/arc_sidebar_importer.cc" },
    { "label": "github.com/imputnet/helium/blob/main/patches/ungoogled-\u2026", "url": "https://github.com/imputnet/helium/blob/main/patches/ungoogled-chromium/disable-ai.patch" }
  ],
  "arc": [
    { "label": "arc.net", "url": "https://arc.net/" },
    { "label": "resources.arc.net (Arc Max)", "url": "https://resources.arc.net/hc/en-us/articles/19335160678679" },
    { "label": "techcrunch.com: Arc Max uses OpenAI’s and Anthropic’s models", "url": "https://techcrunch.com/2023/10/03/arc-browsers-new-ai-powered-features-combine-openai-and-anthropics-models" },
    { "label": "en.wikipedia.org/wiki/Arc_(web_browser)", "url": "https://en.wikipedia.org/wiki/Arc_(web_browser)" },
    { "label": "alternativeto.net: Chrome fully blocks Manifest V2", "url": "https://alternativeto.net/news/2026/6/chrome-moves-to-fully-block-mv2-extensions-effectively-killing-ublock-origin-workarounds/" }
  ],
  "chrome": [
    {
      "label": "chromereleases.googleblog.com/2026/12",
      "url": "https://chromereleases.googleblog.com/2026/12/"
    },
    {
      "label": "chromium.org/chromium-projects",
      "url": "https://www.chromium.org/chromium-projects/"
    },
    {
      "label": "google.com/chrome/ai-innovations",
      "url": "https://www.google.com/chrome/ai-innovations/"
    },
    {
      "label": "blog.google/products-and-platforms/products/chrome/new-c…",
      "url": "https://blog.google/products-and-platforms/products/chrome/new-chrome-productivity-features/"
    },
    {
      "label": "support.google.com/chrome/answer/2364824",
      "url": "https://support.google.com/chrome/answer/2364824"
    },
    {
      "label": "digitaltrends.com/computing/how-to-pin-a-tab-in-google-chrome",
      "url": "https://digitaltrends.com/computing/how-to-pin-a-tab-in-google-chrome"
    },
    {
      "label": "chromeunboxed.com/chrome-is-finally-getting-native-vertical-ta…",
      "url": "https://chromeunboxed.com/chrome-is-finally-getting-native-vertical-tabs-and-you-can-try-them-right-now/"
    },
    {
      "label": "9to5google.com/2024/03/27/chrome-android-declutter-tabs",
      "url": "https://9to5google.com/2024/03/27/chrome-android-declutter-tabs/"
    },
    {
      "label": "support.google.com/chrome/answer/16971124",
      "url": "https://support.google.com/chrome/answer/16971124"
    },
    {
      "label": "ghacks.net/2024/03/13/first-look-at-google-chromes-upco…",
      "url": "https://www.ghacks.net/2024/03/13/first-look-at-google-chromes-upcoming-link-preview-feature/"
    },
    {
      "label": "blog.google/products-and-platforms/products/chrome/searc…",
      "url": "https://blog.google/products-and-platforms/products/chrome/search-your-tabs-bookmarks-and-history-in-the-chrome-address-bar/"
    },
    {
      "label": "developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecat…",
      "url": "https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline"
    },
    {
      "label": "support.google.com/chrome/answer/7632919",
      "url": "https://support.google.com/chrome/answer/7632919"
    },
    {
      "label": "support.google.com/chrome/answer/96816",
      "url": "https://support.google.com/chrome/answer/96816?hl=en"
    },
    {
      "label": "support.google.com/chrome/answer/185277",
      "url": "https://support.google.com/chrome/answer/185277"
    },
    {
      "label": "help.netflix.com/en/node/23742",
      "url": "https://help.netflix.com/en/node/23742"
    },
    {
      "label": "digitaltrends.com/computing/best-browser-chrome-vs-firefox-vs-…",
      "url": "https://www.digitaltrends.com/computing/best-browser-chrome-vs-firefox-vs-safari-vs-edge/"
    }
  ],
  "edge": [
    {
      "label": "learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-stab…",
      "url": "https://learn.microsoft.com/en-us/deployedge/microsoft-edge-relnote-stable-channel"
    },
    {
      "label": "blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-acr…",
      "url": "https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/"
    },
    {
      "label": "explore.microsoft.com/en-us/edge/features/vertical-tabs",
      "url": "https://explore.microsoft.com/en-us/edge/features/vertical-tabs"
    },
    {
      "label": "support.microsoft.com/en-us/edge/getting-started-with-microsoft-ed…",
      "url": "https://support.microsoft.com/en-us/edge/getting-started-with-microsoft-edge-workspaces"
    },
    {
      "label": "techcommunity.microsoft.com/discussions/edgeinsiderdiscussions/pinned-ta…",
      "url": "https://techcommunity.microsoft.com/discussions/edgeinsiderdiscussions/pinned-tabs-in-vertical-layout/2056927"
    },
    {
      "label": "learn.microsoft.com/en-us/DeployEdge/microsoft-edge-browser-poli…",
      "url": "https://learn.microsoft.com/en-us/DeployEdge/microsoft-edge-browser-policies/splitscreenenabled"
    },
    {
      "label": "learn.microsoft.com/en-us/DeployEdge/microsoft-edge-browser-poli…",
      "url": "https://learn.microsoft.com/en-us/DeployEdge/microsoft-edge-browser-policies/showtabpreviewenabled"
    },
    {
      "label": "blogs.windows.com/msedgedev/2026/08/07/moving-the-microsoft-ed…",
      "url": "https://blogs.windows.com/msedgedev/2026/08/07/moving-the-microsoft-edge-extensions-ecosystem-forward-with-manifest-version-3/"
    },
    {
      "label": "support.microsoft.com/en-us/microsoft-edge/learn-about-tracking-pr…",
      "url": "https://support.microsoft.com/en-us/microsoft-edge/learn-about-tracking-prevention-in-microsoft-edge-5ac125e8-9b90-8d59-fa2c-7f2e9a44d869"
    },
    {
      "label": "support.microsoft.com/en-us/edge/import-browser-data-from-safari-t…",
      "url": "https://support.microsoft.com/en-us/edge/import-browser-data-from-safari-to-microsoft-edge-in-macos-mojave"
    },
    {
      "label": "help.netflix.com/en/node/23742",
      "url": "https://help.netflix.com/en/node/23742"
    },
    {
      "label": "digitaltrends.com/computing/best-browser-chrome-vs-firefox-vs-…",
      "url": "https://www.digitaltrends.com/computing/best-browser-chrome-vs-firefox-vs-safari-vs-edge/"
    }
  ],
  "brave": [
    {
      "label": "brave.com/leo",
      "url": "https://brave.com/leo/"
    },
    {
      "label": "brave.com/latest",
      "url": "https://brave.com/latest/"
    },
    {
      "label": "brave.com/premium",
      "url": "https://brave.com/premium/"
    },
    {
      "label": "github.com/brave/brave-core",
      "url": "https://github.com/brave/brave-core"
    },
    {
      "label": "brave.com/about",
      "url": "https://brave.com/about/"
    },
    {
      "label": "brave.com/blog/vertical-tabs",
      "url": "https://brave.com/blog/vertical-tabs/"
    },
    {
      "label": "brave.com/blog/containers",
      "url": "https://brave.com/blog/containers/"
    },
    {
      "label": "support.brave.app/hc/ja/articles/13383683902733-How-do-I-use-t…",
      "url": "https://support.brave.app/hc/ja/articles/13383683902733-How-do-I-use-the-Memory-and-Energy-Saver-features-in-Brave"
    },
    {
      "label": "piunikaweb.com/2026/10/12/brave-browser-stack-split-screen-…",
      "url": "https://piunikaweb.com/2026/10/12/brave-browser-stack-split-screen-tabs/"
    },
    {
      "label": "windowscentral.com/software-apps/mozilla-firefox-and-brave-keep…",
      "url": "https://www.windowscentral.com/software-apps/mozilla-firefox-and-brave-keep-ublock-origin-alive-while-chrome-and-edge-block-the-adblocker"
    },
    {
      "label": "brave.com/shields",
      "url": "https://brave.com/shields/"
    },
    {
      "label": "supasidebar.com/blog/arc-browser-to-brave",
      "url": "https://supasidebar.com/blog/arc-browser-to-brave"
    },
    {
      "label": "github.com/brave/brave-browser/wiki/Brave-Sync-v2",
      "url": "https://github.com/brave/brave-browser/wiki/Brave-Sync-v2"
    },
    {
      "label": "support.brave.app/hc/en-us/articles/360023851591",
      "url": "https://support.brave.app/hc/en-us/articles/360023851591"
    },
    {
      "label": "brave.com/privacy-updates/32-custom-scriptlets",
      "url": "https://brave.com/privacy-updates/32-custom-scriptlets/"
    },
    {
      "label": "digitaltrends.com/computing/best-browser-chrome-vs-firefox-vs-…",
      "url": "https://www.digitaltrends.com/computing/best-browser-chrome-vs-firefox-vs-safari-vs-edge/"
    }
  ],
  "safari": [
    {
      "label": "developer.apple.com/tutorials/data/documentation/safari-release-…",
      "url": "https://developer.apple.com/tutorials/data/documentation/safari-release-notes/safari-27_3-release-notes.md"
    },
    {
      "label": "webkit.org/licensing-webkit",
      "url": "https://webkit.org/licensing-webkit/"
    },
    {
      "label": "apple.com/safari",
      "url": "https://www.apple.com/safari/"
    },
    {
      "label": "developer.apple.com/tutorials/data/documentation/safari-release-…",
      "url": "https://developer.apple.com/tutorials/data/documentation/safari-release-notes.json"
    },
    {
      "label": "support.apple.com/en-au/105100",
      "url": "https://support.apple.com/en-au/105100"
    },
    {
      "label": "support.apple.com/en-sg/guide/safari/ibrw0495694f",
      "url": "https://support.apple.com/en-sg/guide/safari/ibrw0495694f"
    },
    {
      "label": "support.apple.com/guide/safari/ibrw1045/mac",
      "url": "https://support.apple.com/guide/safari/ibrw1045/mac"
    },
    {
      "label": "support.apple.com/guide/safari/ibrw49c06cd2/mac",
      "url": "https://support.apple.com/guide/safari/ibrw49c06cd2/mac"
    },
    {
      "label": "support.apple.com/en-au/guide/safari/cpsh003/mac",
      "url": "https://support.apple.com/en-au/guide/safari/cpsh003/mac"
    },
    {
      "label": "heise.de/-10511422",
      "url": "https://heise.de/-10511422"
    },
    {
      "label": "support.apple.com/guide/safari/ibrw1015/mac",
      "url": "https://support.apple.com/guide/safari/ibrw1015/mac"
    },
    {
      "label": "help.netflix.com/en/node/23742",
      "url": "https://help.netflix.com/en/node/23742"
    },
    {
      "label": "support.apple.com/guide/mac-help/dom122pp864g/mac",
      "url": "https://support.apple.com/guide/mac-help/dom122pp864g/mac"
    },
    {
      "label": "usmobile.com/blog/best-browser-mac-2026",
      "url": "https://www.usmobile.com/blog/best-browser-mac-2026/"
    }
  ],
  "firefox": [
    {
      "label": "firefox.com/en-US",
      "url": "https://www.firefox.com/en-US/"
    },
    {
      "label": "github.com/mozilla-firefox/firefox",
      "url": "https://github.com/mozilla-firefox/firefox"
    },
    {
      "label": "omgubuntu.co.uk/2026/12/firefox-162-released",
      "url": "https://www.omgubuntu.co.uk/2026/12/firefox-162-released"
    },
    {
      "label": "mozilla.org/en-US/firefox/137.0/whatsnew",
      "url": "https://www.mozilla.org/en-US/firefox/137.0/whatsnew/"
    },
    {
      "label": "firefox.com/en-US/firefox/138.0/releasenotes",
      "url": "https://www.firefox.com/en-US/firefox/138.0/releasenotes/"
    },
    {
      "label": "firefox.com/en-US/firefox/149.0/releasenotes",
      "url": "https://www.firefox.com/en-US/firefox/149.0/releasenotes/"
    },
    {
      "label": "blog.mozilla.org/en/mozilla/ai/ai-tech/ai-link-previews-firefox",
      "url": "https://blog.mozilla.org/en/mozilla/ai/ai-tech/ai-link-previews-firefox/"
    },
    {
      "label": "support.mozilla.org/en-US/kb/quick-actions-firefox-search-bar",
      "url": "https://support.mozilla.org/en-US/kb/quick-actions-firefox-search-bar"
    },
    {
      "label": "firefox.com/en-US/blog/5-reasons-to-choose-firefox",
      "url": "https://www.firefox.com/en-US/blog/5-reasons-to-choose-firefox/"
    },
    {
      "label": "firefox.com/en-US/firefox/162.0/releasenotes",
      "url": "https://www.firefox.com/en-US/firefox/162.0/releasenotes/"
    },
    {
      "label": "help.netflix.com/en/node/23742",
      "url": "https://help.netflix.com/en/node/23742"
    },
    {
      "label": "privacyguides.org/news/2026/02/27/firefox-148-releases-with-pr…",
      "url": "https://www.privacyguides.org/news/2026/02/27/firefox-148-releases-with-promised-ai-killswitch-feature.md"
    }
  ],
  "vivaldi": [
    {
      "label": "vivaldi.com/press/vivaldi-8-0-the-most-significant-desig…",
      "url": "https://vivaldi.com/press/vivaldi-8-0-the-most-significant-design-overhaul-in-the-browsers-history/"
    },
    {
      "label": "vivaldi.com/blog/desktop/minor-update-six-8-3",
      "url": "https://vivaldi.com/blog/desktop/minor-update-six-8-3/"
    },
    {
      "label": "help.vivaldi.com/desktop/privacy/is-vivaldi-open-source",
      "url": "https://help.vivaldi.com/desktop/privacy/is-vivaldi-open-source/"
    },
    {
      "label": "vivaldi.com/company",
      "url": "https://vivaldi.com/company/"
    },
    {
      "label": "vivaldi.com/blog/desktop/releases",
      "url": "https://vivaldi.com/blog/desktop/releases"
    },
    {
      "label": "vivaldi.com/blog/vivaldi-on-desktop-8-3",
      "url": "https://vivaldi.com/blog/vivaldi-on-desktop-8-3/"
    },
    {
      "label": "help.vivaldi.com/desktop/tabs/workspaces",
      "url": "https://help.vivaldi.com/desktop/tabs/workspaces/"
    },
    {
      "label": "help.vivaldi.com/desktop/tools/user-profiles",
      "url": "https://help.vivaldi.com/desktop/tools/user-profiles/"
    },
    {
      "label": "vivaldi.com/features",
      "url": "https://vivaldi.com/features/"
    },
    {
      "label": "vivaldi.com/blog/mobile/android-5-5-2793-3",
      "url": "https://vivaldi.com/blog/mobile/android-5-5-2793-3/"
    },
    {
      "label": "piunikaweb.com/2026/07/13/vivaldi-ublock-origin-mv2-extensi…",
      "url": "https://piunikaweb.com/2026/07/13/vivaldi-ublock-origin-mv2-extensions-clarification/"
    },
    {
      "label": "vivaldi.com/features/ad-blocker",
      "url": "https://vivaldi.com/features/ad-blocker/"
    },
    {
      "label": "forum.vivaldi.net/topic/102822/migration-from-arc/2",
      "url": "https://forum.vivaldi.net/topic/102822/migration-from-arc/2"
    },
    {
      "label": "vivaldi.com/privacy/sync",
      "url": "https://vivaldi.com/privacy/sync"
    },
    {
      "label": "help.vivaldi.com/desktop/media/widevinecdm-eme-drm-netflix-am…",
      "url": "https://help.vivaldi.com/desktop/media/widevinecdm-eme-drm-netflix-amazon-spotify/"
    },
    {
      "label": "vivaldi.com/blog/keep-exploring",
      "url": "https://vivaldi.com/blog/keep-exploring/"
    },
    {
      "label": "forum.vivaldi.net/topic/24460/persistent-page-actions/14",
      "url": "https://forum.vivaldi.net/topic/24460/persistent-page-actions/14"
    },
    {
      "label": "digitaltrends.com/computing/the-vivaldi-8-0-update-makes-it-ha…",
      "url": "https://www.digitaltrends.com/computing/the-vivaldi-8-0-update-makes-it-harder-than-ever-to-go-back-to-chrome/"
    }
  ],
  "orion": [
    {
      "label": "digitaltrends.com/computing/kagi-is-pulling-orion-from-windows…",
      "url": "https://digitaltrends.com/computing/kagi-is-pulling-orion-from-windows-and-linux-leaving-its-cross-browser-extension-dream-behind/"
    },
    {
      "label": "blog.kagi.com/orion",
      "url": "https://blog.kagi.com/orion"
    },
    {
      "label": "orionbrowser.com/orionplus",
      "url": "https://orionbrowser.com/orionplus"
    },
    {
      "label": "piunikaweb.com/2026/11/27/orion-browser-for-linux-windows-g…",
      "url": "https://piunikaweb.com/2026/11/27/orion-browser-for-linux-windows-goes-open-source-as-kagi-publishes-github/"
    },
    {
      "label": "orionbrowser.com/updates/orion-release-notes",
      "url": "https://orionbrowser.com/updates/orion-release-notes"
    },
    {
      "label": "orionbrowser.com/platforms/macos",
      "url": "https://orionbrowser.com/platforms/macos"
    },
    {
      "label": "help.kagi.com/orion/features/tab-groups.html",
      "url": "https://help.kagi.com/orion/features/tab-groups.html"
    },
    {
      "label": "help.kagi.com/orion/features/profiles.html",
      "url": "https://help.kagi.com/orion/features/profiles.html"
    },
    {
      "label": "orionfeedback.org/d/80-side-by-side-tabs-split-view",
      "url": "https://orionfeedback.org/d/80-side-by-side-tabs-split-view?page=5"
    },
    {
      "label": "help.kagi.com/orion/features/link-previews.html",
      "url": "https://help.kagi.com/orion/features/link-previews.html"
    },
    {
      "label": "orionfeedback.org/d/1831-add-a-command-palette",
      "url": "https://orionfeedback.org/d/1831-add-a-command-palette"
    },
    {
      "label": "help.kagi.com/orion/browser-extensions/macos-extensions.html",
      "url": "https://help.kagi.com/orion/browser-extensions/macos-extensions.html"
    },
    {
      "label": "help.kagi.com/orion/getting-started/importing.html",
      "url": "https://help.kagi.com/orion/getting-started/importing.html"
    },
    {
      "label": "help.kagi.com/orion/features/syncing-data.html",
      "url": "https://help.kagi.com/orion/features/syncing-data.html"
    },
    {
      "label": "apps.apple.com/us/app/kagi/id1484498200",
      "url": "https://apps.apple.com/us/app/kagi/id1484498200"
    },
    {
      "label": "orionfeedback.org/d/2785-netflix-stream-error",
      "url": "https://orionfeedback.org/d/2785-netflix-stream-error?page=7"
    },
    {
      "label": "help.kagi.com/orion/features/summarize-page.html",
      "url": "https://help.kagi.com/orion/features/summarize-page.html"
    },
    {
      "label": "9to5mac.com/2025/11/26/new-mac-browser-orion-is-inspired…",
      "url": "https://9to5mac.com/2025/11/26/new-mac-browser-orion-is-inspired-by-apple-with-speed-privacy-and-webkit/"
    }
  ],
  "zen": [
    {
      "label": "byearc.com/browsers/zen",
      "url": "https://byearc.com/browsers/zen"
    },
    {
      "label": "zen-browser.app/release-notes",
      "url": "https://zen-browser.app/release-notes/"
    },
    {
      "label": "github.com/zen-browser/desktop",
      "url": "https://github.com/zen-browser/desktop"
    },
    {
      "label": "docs.zen-browser.app/faq",
      "url": "https://docs.zen-browser.app/faq"
    },
    {
      "label": "docs.zen-browser.app/user-manual/shortcuts",
      "url": "https://docs.zen-browser.app/user-manual/shortcuts"
    },
    {
      "label": "omgubuntu.co.uk/2025/08/zen-browser-is-what-mozilla-firefox-…",
      "url": "https://www.omgubuntu.co.uk/2025/08/zen-browser-is-what-mozilla-firefox-should-be"
    }
  ],
  "dia": [
    {
      "label": "byearc.com/browsers/dia",
      "url": "https://byearc.com/browsers/dia"
    },
    {
      "label": "diabrowser.com/changelog",
      "url": "https://www.diabrowser.com/changelog"
    },
    {
      "label": "diabrowser.com/plans",
      "url": "https://www.diabrowser.com/plans"
    },
    {
      "label": "techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-a…",
      "url": "https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/"
    },
    {
      "label": "diabrowser.com",
      "url": "https://www.diabrowser.com/"
    },
    {
      "label": "diabrowser.com/security",
      "url": "https://www.diabrowser.com/security"
    },
    {
      "label": "windowsforum.com/news/dia-ai-browser-for-windows-tab-chat-chr…",
      "url": "https://windowsforum.com/news/dia-ai-browser-for-windows-tab-chat-chrome-import-and-privacy-tradeoffs.451552/"
    }
  ],
  "search": [
    {
      "label": "searchbrowser.app/faq",
      "url": "https://searchbrowser.app/faq"
    },
    {
      "label": "github.com/driceroland/Search/blob/main/README.md",
      "url": "https://github.com/driceroland/Search/blob/main/README.md"
    },
    {
      "label": "searchbrowser.app",
      "url": "https://searchbrowser.app/"
    },
    {
      "label": "github.com/driceroland/Search",
      "url": "https://github.com/driceroland/Search"
    },
    {
      "label": "github.com/driceroland/Search/blob/main/Sources/Search/…",
      "url": "https://github.com/driceroland/Search/blob/main/Sources/Search/SettingsIndex.swift"
    },
    {
      "label": "byearc.com/browsers/search-browser",
      "url": "https://byearc.com/browsers/search-browser"
    },
    {
      "label": "news.ycombinator.com/item",
      "url": "https://news.ycombinator.com/item?id=50551398"
    }
  ],
  "yab": [
    {
      "label": "yetanotherbrowser.com/manual",
      "url": "https://yetanotherbrowser.com/manual"
    },
    {
      "label": "github.com/yetanotherbrowser/yab",
      "url": "https://github.com/yetanotherbrowser/yab"
    },
    {
      "label": "yetanotherbrowser.com",
      "url": "https://yetanotherbrowser.com/"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/LICENSE",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/LICENSE"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/GOVERNANCE.md",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/GOVERNANCE.md"
    },
    {
      "label": "yetanotherbrowser.com/changelog",
      "url": "https://yetanotherbrowser.com/changelog"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/docs/keyboar…",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/docs/keyboard.md"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/Sources/Fast…",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/Sources/Fast/Prefs.swift"
    },
    {
      "label": "byearc.com/browsers/yab",
      "url": "https://byearc.com/browsers/yab"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/YabCore/ext/…",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/YabCore/ext/README.md"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/docs/privacy.md",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/docs/privacy.md"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/Sources/Fast…",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/Sources/Fast/ChromiumDRM.swift"
    },
    {
      "label": "github.com/yetanotherbrowser/yab/blob/main/docs/space-s…",
      "url": "https://github.com/yetanotherbrowser/yab/blob/main/docs/space-switching.md"
    },
    {
      "label": "ithinkdiff.com/yab-browser-arc-alternative-mac-claude-chatgpt",
      "url": "https://www.ithinkdiff.com/yab-browser-arc-alternative-mac-claude-chatgpt/"
    }
  ],
  "crest": [
    {
      "label": "github.com/crest-browser/Crest",
      "url": "https://github.com/crest-browser/Crest"
    },
    {
      "label": "github.com/crest-browser/Crest/blob/main/LICENSE",
      "url": "https://github.com/crest-browser/Crest/blob/main/LICENSE"
    },
    {
      "label": "crestbrowser.com",
      "url": "https://crestbrowser.com/"
    },
    {
      "label": "crestbrowser.com/guides/sub-spaces",
      "url": "https://crestbrowser.com/guides/sub-spaces/"
    },
    {
      "label": "crestbrowser.com/guides/history-archive-and-downloads",
      "url": "https://crestbrowser.com/guides/history-archive-and-downloads/"
    },
    {
      "label": "crestbrowser.com/guides/peek-and-quick-window",
      "url": "https://crestbrowser.com/guides/peek-and-quick-window/"
    },
    {
      "label": "crestbrowser.com/guides/keyboard-shortcuts",
      "url": "https://crestbrowser.com/guides/keyboard-shortcuts/"
    },
    {
      "label": "crestbrowser.com/guides/extension-compatibility",
      "url": "https://crestbrowser.com/guides/extension-compatibility/"
    },
    {
      "label": "github.com/crest-browser/Crest/blob/main/CrestEngines/C…",
      "url": "https://github.com/crest-browser/Crest/blob/main/CrestEngines/Chromium/Patches/manifest-v2-extensions.patch"
    },
    {
      "label": "crestbrowser.com/guides/content-blocking-and-site-permissions",
      "url": "https://crestbrowser.com/guides/content-blocking-and-site-permissions/"
    },
    {
      "label": "crestbrowser.com/guides/move-to-crest",
      "url": "https://crestbrowser.com/guides/move-to-crest/"
    },
    {
      "label": "apps.apple.com/us/app/crest-browser/id6797335023",
      "url": "https://apps.apple.com/us/app/crest-browser/id6797335023"
    },
    {
      "label": "github.com/crest-browser/Crest/releases/tag/v0.12.0",
      "url": "https://github.com/crest-browser/Crest/releases/tag/v0.12.0"
    }
  ],
  "ardia": [
    {
      "label": "ardia.dev",
      "url": "https://ardia.dev/"
    },
    {
      "label": "github.com/ardia-browser/ardia/blob/main/NOTICE",
      "url": "https://github.com/ardia-browser/ardia/blob/main/NOTICE"
    },
    {
      "label": "github.com/ardia-browser/ardia",
      "url": "https://github.com/ardia-browser/ardia"
    },
    {
      "label": "github.com/ardia-browser/ardia/releases/tag/v0.2.51",
      "url": "https://github.com/ardia-browser/ardia/releases/tag/v0.2.51"
    },
    {
      "label": "github.com/ardia-browser/ardia/blob/main/apps/docs/docs…",
      "url": "https://github.com/ardia-browser/ardia/blob/main/apps/docs/docs/sidebar-and-tabs.mdx"
    },
    {
      "label": "github.com/ardia-browser/ardia/blob/main/apps/docs/docs…",
      "url": "https://github.com/ardia-browser/ardia/blob/main/apps/docs/docs/spaces-and-profiles.mdx"
    },
    {
      "label": "byearc.com/browsers/ardia",
      "url": "https://byearc.com/browsers/ardia"
    },
    {
      "label": "ardia.dev/arc",
      "url": "https://ardia.dev/arc/"
    },
    {
      "label": "github.com/ardia-browser/ardia/blob/main/crates/ardia-u…",
      "url": "https://github.com/ardia-browser/ardia/blob/main/crates/ardia-ui/src/host_data.rs"
    },
    {
      "label": "github.com/ardia-browser/ardia/blob/main/apps/docs/docs…",
      "url": "https://github.com/ardia-browser/ardia/blob/main/apps/docs/docs/shortcuts.mdx"
    },
    {
      "label": "github.com/ardia-browser/ardia/blob/main/apps/docs/docs…",
      "url": "https://github.com/ardia-browser/ardia/blob/main/apps/docs/docs/site-controls.mdx"
    }
  ]
};
