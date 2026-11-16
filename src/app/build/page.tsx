import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Build from source",
  description: "Build Cra on your own Mac: one script fetches Cra’s engine, Chrome’s own framework, compiles the Swift app and assembles the bundle.",
  path: "/build",
});

export default function BuildPage() {
  return (
    <PageShell eyebrow="For developers" title="Build from source" lede="Cra is a Swift app around Chrome’s own framework. One script does the whole build.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Build from source", path: "/build" }])} />
      <div className="article">
        <h2 className="!mt-0">Requirements</h2>
        <ul>
          <li>macOS 14 or later, on Apple silicon or Intel. The fetch script pins Cra’s engine build for your Mac’s CPU.</li>
          <li>Xcode 16 or later, for the Swift 5.10 toolchain and the macOS 14 SDK.</li>
          <li>About 1 GB of disk for the engine and build products.</li>
        </ul>

        <h2>Build and run</h2>
        <pre><code>{`git clone ${site.githubUrl}.git
cd cra
scripts/build.sh      # first run fetches the engine (about 110 MB)
scripts/run.sh        # builds if needed, then opens build/Cra.app
scripts/dev.sh        # dev loop: rebuilds and relaunches on save`}</code></pre>
        <p>
          <code>scripts/build.sh debug</code> makes a debug build. <code>scripts/run.sh --rebuild</code> forces a rebuild before launching. <code>scripts/dev.sh</code> keeps a debug <code>CraDev.app</code> running and rebuilds it in a few seconds whenever a source file changes.
        </p>

        <h2>What the build script does</h2>
        <ol>
          <li>Runs <code>scripts/fetch-engine.sh</code>, which downloads the pinned engine into <code>vendor/engine</code>: Chrome’s own framework, built from a Chrome stable release with Cra’s layer and patches, its helper apps inside. Skipped when already done.</li>
          <li>Runs <code>swift build</code> for the app, which reaches the engine through the bridge header in <code>Sources/CraCEF/include</code>.</li>
          <li>Stages <code>Cra.app</code> with the engine’s framework and Sparkle for updates.</li>
          <li>Ad-hoc signs everything, innermost first, then syncs the bundle into <code>build/Cra.app</code> so LaunchServices keeps treating it as the same app.</li>
        </ol>

        <h2>Environment variables</h2>
        <table>
          <thead><tr><th>Variable</th><th>Default</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><code>CRA_VERSION</code></td><td><code>0.1.0</code></td><td>Marketing version written into Info.plist</td></tr>
            <tr><td><code>CRA_BUILD</code></td><td>timestamp</td><td>Build number written into Info.plist</td></tr>
            <tr><td><code>CRA_ARCH</code></td><td>this Mac’s CPU</td><td><code>x86_64</code> or <code>arm64</code>: build for the other CPU, into <code>build/&lt;arch&gt;/Cra.app</code></td></tr>
            <tr><td><code>CRA_ENGINE_OUT</code></td><td>unset</td><td>Use an engine you built yourself with <code>scripts/build-chromium.sh</code></td></tr>
          </tbody>
        </table>

        <h2>Layout</h2>
        <table>
          <tbody>
            <tr><td><code>Sources/Cra</code></td><td>The app: model, store, sidebar, command bar, windows, split view, import, settings</td></tr>
            <tr><td><code>Sources/CraCEF/include</code></td><td>The bridge’s header, the engine API the Swift app sees</td></tr>
            <tr><td><code>engine/chromium</code></td><td>The engine: Cra’s layer inside Chrome, its patches and branding</td></tr>
            <tr><td><code>docs/arc-reverse-engineering.md</code></td><td>What was learned from Arc’s data files and how</td></tr>
            <tr><td><code>brand/</code></td><td>Logo assets</td></tr>
            <tr><td><code>resources/blocklist</code></td><td>The ad and tracker domain list, with its licence notices</td></tr>
            <tr><td><code>vendor/engine</code></td><td>The engine, fetched, not committed</td></tr>
          </tbody>
        </table>

        <h2>Scripting the running app</h2>
        <p>Cra registers the <code>cra://</code> scheme, which is handy for testing without touching the keyboard:</p>
        <pre><code>{`open "cra://action/newTab"              # any action id from the shortcuts page
open "cra://commandbar?query=github"    # open the command bar with text
open "cra://open?url=https://example.com&background=1"
open "cra://open?url=https://example.com&little=1"   # in a Little Window
open "cra://import?source=arc&archive=1&settings=1"
open "cra://dismiss"                    # close sheets, command bar, find bar`}</code></pre>

        <h2>Data</h2>
        <p>
          Everything lives in <code>~/Library/Application Support/Cra</code>: the sidebar and archive as JSON, <code>keybindings.json</code>, cached favicons, <code>chromium.log</code>, and a Chromium profile folder. Delete it to start over. See <Link href="/privacy">privacy</Link> for the full list.
        </p>
      </div>
    </PageShell>
  );
}
