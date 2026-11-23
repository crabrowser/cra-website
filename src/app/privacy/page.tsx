import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "What Cra stores on your Mac, what leaves it, what you can choose to share, and how ad and tracker blocking works. No account, and nothing about how you use Cra shared unless you turn it on.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Privacy" title="Yours alone, on your Mac" lede="Cra has no ads and no tracking, and it shares nothing about how you use it unless you turn that on. Here is exactly what it stores, what leaves your Mac and why.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <div className="article">
        <p className="caption !mt-0 text-black/50">Last updated 12 November 2026</p>

        <h2>The short version</h2>
        <ul>
          <li>Cra has no account. What you browse is never sent to Cra.</li>
          <li>To count its users, Cra sends a random ID once a day with its version and chip, and nothing else. <a href="#user-count">How it works</a>.</li>
          <li>You can choose to share anonymous usage stats and crash reports to help improve Cra. They are off until you turn them on, and never include the sites you visit or anything that identifies you. <a href="#sharing">What they hold</a>.</li>
          <li>Your sidebar, archive and settings are plain files on your Mac.</li>
          <li>Pages you visit talk to the sites you visit, as in any browser. Searches and search suggestions go to the engine you chose.</li>
          <li>Ads and trackers are blocked by default, from a list that ships inside the app.</li>
          <li>This website sets no cookies. It counts visits with a self-hosted analytics script.</li>
        </ul>

        <h2>What stays on your Mac</h2>
        <p>Everything is under <code>~/Library/Application Support/Cra</code>.</p>
        <table>
          <tbody>
            <tr><td>Sidebar and archive</td><td>JSON files describing your spaces, pinned tabs, Today lists, favorites, folders and archived tabs, with timestamped copies as a local safety net.</td></tr>
            <tr><td><code>keybindings.json</code></td><td>Your shortcut overrides.</td></tr>
            <tr><td><code>favicons</code></td><td>Site icons, received from the pages themselves while they load.</td></tr>
            <tr><td><code>Chromium</code></td><td>A standard Chrome-style profile for the engine: history, cookies, saved passwords, extensions, cache and site data for the pages you visit. Passwords and cookies are encrypted with a key kept in your macOS keychain, as Chrome does.</td></tr>
            <tr><td><code>chromium.log</code></td><td>The engine’s log, useful when reporting a bug.</td></tr>
          </tbody>
        </table>
        <p>Deleting the folder removes everything and resets Cra.</p>

        <h2>What leaves your Mac</h2>
        <ul>
          <li><strong>Web pages.</strong> Cra renders pages with Chromium, Chrome’s own engine. Sites see what they would see from Chrome, and their own privacy policies apply.</li>
          <li><strong>Searches.</strong> When you search from the command bar, the query goes to the engine chosen in Settings: Google by default, or DuckDuckGo, Bing or Kagi.</li>
          <li><strong>Suggestions.</strong> As you type in the command bar, Cra sends what you’ve typed to your search engine to get suggestions, as Chrome and Arc do. You can turn this off in Settings → Advanced.</li>
          <li><strong>Extensions.</strong> Installing from the Chrome Web Store talks to Google, as it does in Chrome. Each extension can see what its permissions allow, so install the ones you trust.</li>
          <li><strong>Updates.</strong> Every 8 hours Cra downloads its list of releases from GitHub, and new versions from there too. GitHub sees your IP address and the Cra version; Cra turns off the updater’s Mac profile. What changed is on the <Link href="/release-notes">release notes</Link> page.</li>
          <li id="user-count" className="scroll-mt-[120px]"><strong>User count.</strong> Once a day Cra sends this website, crabrowser.app, a random ID it made on your Mac the first time it ran, with the Cra version and whether the Mac has Apple silicon or Intel. That is how Cra counts how many people use it each day, week and month. It holds nothing about you, your Mac or what you do in Cra, and it is kept in Phantom, the analytics service described below, without your IP address. Deleting Cra’s data folder makes a new ID. Copies of Cra built from source, and test copies, never send it.</li>
          <li><strong>Safe Browsing.</strong> Cra downloads Google’s lists of phishing and malware sites a few minutes after it starts and then once a day, and checks addresses against them on your Mac. Only when an address matches does it ask Google, sending the first bytes of the address’s hash, never the address itself, as Chrome does.</li>
          <li><strong>Engine components.</strong> Chromium keeps a few parts of itself current from Google’s servers, as Chrome does: the list of revoked certificates, the Widevine module for protected video and similar data files. Those requests carry the engine and macOS versions, not your browsing. The <Link href="/security#update-privacy">security page</Link> has the details.</li>
        </ul>

        <h2 id="sharing" className="scroll-mt-[120px]">What you can choose to share</h2>
        <p>
          The last step of setting up Cra, and Settings → Privacy, offer to help improve Cra by sharing usage stats and crash reports. Both are off until you turn them on, and you can turn them off again at any time. Settings → Privacy → Show What’s Sent opens the next usage report exactly as it would go out.
        </p>
        <p>
          <strong>Usage stats</strong> go out once a day, so the number of reports each day says roughly how many people use Cra and which versions they run. Each report has a new random ID, so two reports can’t be tied together or to you. A report holds:
        </p>
        <table>
          <tbody>
            <tr><td>Versions</td><td>The Cra version and build, and the macOS version (such as 26.7).</td></tr>
            <tr><td>Your Mac</td><td>Apple silicon or Intel, and the amount of memory.</td></tr>
            <tr><td>Rough counts</td><td>How many spaces, profiles, tabs and extensions, as ranges such as “21–50”.</td></tr>
            <tr><td>Changed settings</td><td>The switches and choices in Settings you changed from the default, such as “Block cookie banners: on”. Never a site, a folder, a name or anything you typed.</td></tr>
          </tbody>
        </table>
        <p>
          <strong>Crash reports.</strong> When Cra or part of it crashes, macOS writes a crash report on your Mac. At the next launch Cra shows it and asks before sending it, unless you chose to send them automatically or never. Before anything leaves, Cra removes everything that could identify you or the Mac: file paths, your user name and user ID, and the IDs macOS gives the Mac and its sessions. Addresses keep only the site’s name. What is left is what Cra was doing: the error, the code each thread was running, the libraries loaded, and the Cra and macOS versions and Mac model. “Show Report” in the dialog shows exactly that.
        </p>
        <p>
          Both go to this website, crabrowser.app, which checks that a report holds only the fields above. Usage stats are kept in Phantom, the analytics service described below, apart from the website’s visits; crash reports in private storage at Vercel, where this site runs, in Frankfurt. Your IP address is not stored with either. Nothing is sold, shared or used for ads. Copies of Cra built from source, and test copies, never send anything.
        </p>

        <h2 id="blocking" className="scroll-mt-[120px]">Ad and tracker blocking</h2>
        <p>
          Settings → Privacy → Block ads and trackers is on by default. Cra cancels requests to more than 22,000 known ad and tracker domains, and their subdomains, unless the request belongs to the site you are on, so logins and a site’s own content keep working. The check happens on your Mac against a list bundled with the app; nothing about the pages you visit is sent anywhere to decide.
        </p>
        <p>
          The list combines the <a href="https://github.com/AdAway/adaway.github.io" target="_blank" rel="noreferrer">AdAway default blocklist</a> (CC BY 3.0, by Kicelo, Dominik Schuermann and the AdAway contributors) and <a href="https://github.com/anudeepND/blacklist" target="_blank" rel="noreferrer">Anudeep’s adservers list</a> (MIT), reduced to bare domains.
        </p>

        <h2>Imports</h2>
        <p>
          Importing reads the other browser’s files on your Mac and writes into Cra’s. Nothing is uploaded. To bring passwords and sign-ins from a Chromium browser such as Chrome, Arc or Dia, Cra asks macOS for that browser’s key in your keychain, and macOS asks you first. The data is decrypted on your Mac and encrypted again for Cra’s own profile. Firefox and Safari passwords come from a file you export yourself; Cra reads it once and does not keep a copy.
        </p>

        <h2 id="iphone" className="scroll-mt-[120px]">Cra on iPhone</h2>
        <p>
          The iPhone app has no account either and shares nothing about how you use it. It renders pages with Safari’s engine, WebKit.
        </p>
        <ul>
          <li><strong>On the phone.</strong> Your tabs, archive, favorites and settings are files inside the app, with WebKit’s cookies and site data. Downloads go to Files ▸ On My iPhone ▸ Cra. Clear Browsing Data in App Settings empties the archive and the site data; deleting the app removes everything.</li>
          <li><strong>Searches and suggestions.</strong> Searches go to the engine chosen in App Settings (Google by default, or Bing, DuckDuckGo, Ecosia, Perplexity or Kagi), and what you type goes to that engine for suggestions. Incognito sends nothing until you press Go.</li>
          <li><strong>Browse for Me and summaries.</strong> Browse for Me sends your question to DuckDuckGo for results and then loads the pages it reads, as if you opened them. Writing the answer page, summaries and Reader all happen on the phone, with Apple Intelligence’s on-device model; nothing is sent to an AI service. Without Apple Intelligence these features are hidden.</li>
          <li><strong>Voice search</strong> turns speech into text on the phone, through Apple’s on-device speech recognition.</li>
          <li><strong>Spaces from your Mac</strong> are read from the copy your Mac keeps in your own iCloud Drive, and nowhere else.</li>
          <li><strong>Blocking.</strong> The same ad and tracker list as on the Mac ships inside the app and is applied on the phone.</li>
          <li><strong>Crash reports.</strong> If you turn on Share With App Developers in iOS’s Analytics settings, Apple may send Cra’s developer crash reports. If you test beta builds in Apple’s TestFlight app, it may also send the feedback you choose to send. Apple’s terms cover what it collects.</li>
        </ul>

        <h2>This website</h2>
        <p>The site sets no cookies and loads no third-party scripts. Fonts are served from Google Fonts.</p>
        <p>
          It counts visits with Phantom, a small analytics service hosted by Cra’s developer, served from this domain. The script keeps a random visitor id in your browser’s local storage and records the pages you view, links you follow off the site, the site or campaign that sent you, your browser, operating system, language and screen size, and the country, region and city your IP address points to. The IP address itself is not stored. None of it is sold, shared or used for ads. The home page tries two versions of some of its parts (with or without its Arc section; two headlines), each picked at random and remembered in your browser’s local storage, and records which ones you got and whether you then downloaded Cra, so the versions can be compared. Blocking the script, or clearing site data, stops or resets it. The app sends nothing to Phantom unless you choose to share usage stats (above). Links in the app to this site, such as What’s new, carry a tag naming the button (<code>utm_source=cra-app</code>), so visits from the app can be counted; the tag says nothing about you, and the site removes it from the address bar.
        </p>

        <h2>Changes</h2>
        <p>If this page changes, the date at the top changes with it, and the <Link href="/changelog">changelog</Link> says what moved.</p>
      </div>
    </PageShell>
  );
}
