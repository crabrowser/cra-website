import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "What Cra stores on your Mac, what leaves it, and how ad and tracker blocking works. No account, no server, no telemetry.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Privacy" title="Yours alone, on your Mac" lede="Cra has no telemetry, no ads and no analytics. Here is exactly what it stores, what leaves your Mac and why.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <div className="article">
        <p className="caption !mt-0 text-black/50">Last updated 27 October 2026</p>

        <h2>The short version</h2>
        <ul>
          <li>Cra has no account and no server. Nothing about you is sent to Cra, because there is nowhere to send it.</li>
          <li>Your sidebar, archive and settings are plain files on your Mac.</li>
          <li>Pages you visit talk to the sites you visit, as in any browser. Searches go to the engine you chose.</li>
          <li>Ads and trackers are blocked by default, from a list that ships inside the app.</li>
          <li>This website sets no cookies. It counts visits with a self-hosted analytics script; the app has none.</li>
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
          <li><strong>Web pages.</strong> Cra renders pages with Chromium Embedded Framework. Sites see what they would see from Chrome, and their own privacy policies apply.</li>
          <li><strong>Searches.</strong> When you search from the command bar, the query goes to the engine chosen in Settings: Google by default, or DuckDuckGo, Bing or Kagi.</li>
          <li><strong>Suggestions.</strong> Command bar suggestions are computed on your Mac from your open tabs, archive, history and a bundled list of popular domains. Nothing you type is sent to a suggestion service.</li>
          <li><strong>Extensions.</strong> Installing from the Chrome Web Store talks to Google, as it does in Chrome. Each extension can see what its permissions allow, so install the ones you trust.</li>
          <li><strong>Updates.</strong> Every 8 hours Cra downloads its list of releases from GitHub, and new versions from there too. GitHub sees your IP address and the Cra version; Cra sends no install id and turns off the updater’s Mac profile. What changed is on the <Link href="/release-notes">release notes</Link> page.</li>
          <li><strong>Engine components.</strong> Chromium keeps a few parts of itself current from Google’s servers, as Chrome does: the list of revoked certificates, the Widevine module for protected video and similar data files. Those requests carry the engine and macOS versions, not your browsing. The <Link href="/security#update-privacy">security page</Link> has the details.</li>
        </ul>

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

        <h2>This website</h2>
        <p>The site sets no cookies and loads no third-party scripts. Fonts are served from Google Fonts.</p>
        <p>
          It counts visits with Phantom, a small analytics service hosted by Cra’s developer, served from this domain. The script keeps a random visitor id in your browser’s local storage and records the pages you view, links you follow off the site, the site or campaign that sent you, your browser, operating system, language and screen size, and the country, region and city your IP address points to. The IP address itself is not stored. None of it is sold, shared or used for ads. Blocking the script, or clearing site data, stops or resets it. The app sends nothing to Phantom. Links in the app to this site, such as What’s new, carry a tag naming the button (<code>utm_source=cra-app</code>), so visits from the app can be counted; the tag says nothing about you, and the site removes it from the address bar.
        </p>

        <h2>Changes</h2>
        <p>If this page changes, the date at the top changes with it, and the <Link href="/changelog">changelog</Link> says what moved.</p>
      </div>
    </PageShell>
  );
}
