import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "What Cra stores on your Mac, what leaves it, and what the optional account keeps.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Privacy" title="Yours alone, on your Mac" lede="Cra has no telemetry, no ads and no analytics. Here is exactly what it stores, what leaves your Mac and why.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <div className="article">
        <p className="caption !mt-0 text-black/50">Last updated 24 October 2026</p>

        <h2>The short version</h2>
        <ul>
          <li>Cra works fully signed out. Nothing about you is sent anywhere unless you sign in.</li>
          <li>Your sidebar, archive and settings are plain files on your Mac.</li>
          <li>Pages you visit talk to the sites you visit, as in any browser. Searches go to the engine you chose.</li>
          <li>If you sign in, Cra keeps your settings and a backup of your sidebar on its own backend in the EU. Nothing else.</li>
          <li>This website sets no cookies and runs no analytics.</li>
        </ul>

        <h2>What stays on your Mac</h2>
        <p>Everything is under <code>~/Library/Application Support/Cra</code>.</p>
        <table>
          <tbody>
            <tr><td>Sidebar and archive</td><td>JSON files describing your spaces, pinned tabs, Today lists, favorites, folders and archived tabs, with timestamped copies as a local safety net.</td></tr>
            <tr><td><code>keybindings.json</code></td><td>Your shortcut overrides.</td></tr>
            <tr><td><code>favicons</code></td><td>Site icons, received from the pages themselves while they load.</td></tr>
            <tr><td><code>Chromium</code></td><td>A standard Chrome-style profile for the engine: history, cookies, cache and site data for the pages you visit.</td></tr>
            <tr><td><code>chromium.log</code></td><td>The engine’s log, useful when reporting a bug.</td></tr>
          </tbody>
        </table>
        <p>Deleting the folder removes everything and resets Cra.</p>

        <h2>What leaves your Mac</h2>
        <ul>
          <li><strong>Web pages.</strong> Cra renders pages with Chromium Embedded Framework. Sites see what they would see from Chrome, and their own privacy policies apply.</li>
          <li><strong>Searches.</strong> When you search from the command bar, the query goes to the engine chosen in Settings: Google by default, or DuckDuckGo, Bing or Kagi.</li>
          <li><strong>Suggestions.</strong> Command bar suggestions are computed on your Mac from your open tabs, archive, history and a bundled list of popular domains. Nothing you type is sent to a suggestion service.</li>
          <li><strong>Updates.</strong> Cra does not check for updates or phone home. New builds are announced on the <Link href="/release-notes">release notes</Link> page.</li>
        </ul>

        <h2>The optional account</h2>
        <p>Signing in is a choice, and everything else works without it. If you do sign in, this is what Cra’s backend stores:</p>
        <table>
          <thead><tr><th>Data</th><th>Why</th></tr></thead>
          <tbody>
            <tr><td>Email address and a salted password hash, or your Google account id, name and profile image URL if you continue with Google</td><td>To identify you and let you sign in again</td></tr>
            <tr><td>A random session token per device, with a device name and last-seen time</td><td>So the app never has to treat your account id as a credential</td></tr>
            <tr><td>Your settings: auto-archive window, search engine, tab and toolbar preferences</td><td>To sync them between your Macs</td></tr>
            <tr><td>A backup of your sidebar per device: spaces, pinned tabs, folders, favorites and the tab count</td><td>So you can restore it from Settings → Account</td></tr>
          </tbody>
        </table>
        <p>
          The backend runs on Convex in the <code>eu-west-1</code> region. Backups are sent every ten minutes while you are signed in and the app is running, or when you press Back Up Now. Signing out removes the session from your Mac. To delete your account and everything stored with it, write to <span className="select-all">{site.contactEmail}</span> from the address you signed up with.
        </p>

        <h2>Imports</h2>
        <p>Importing from Arc or Dia reads their files on your Mac and writes into Cra’s. Nothing is uploaded.</p>

        <h2>This website</h2>
        <p>The site is static. It sets no cookies, loads no analytics and uses no third-party scripts. Fonts are served from Google Fonts.</p>

        <h2>Changes</h2>
        <p>If this page changes, the date at the top changes with it, and the <Link href="/changelog">changelog</Link> says what moved.</p>
      </div>
    </PageShell>
  );
}
