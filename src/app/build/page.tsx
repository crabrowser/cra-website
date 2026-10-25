import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Build from source",
  description: "Build Cra on your own Mac: one script fetches Chromium Embedded Framework, compiles the Swift app and assembles the bundle.",
  path: "/build",
});

export default function BuildPage() {
  return (
    <PageShell eyebrow="For developers" title="Build from source" lede="Cra is a Swift package around Chromium Embedded Framework. One script does the whole build.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Build from source", path: "/build" }])} />
      <div className="article">
        <h2 className="!mt-0">Requirements</h2>
        <ul>
          <li>macOS 14 or later on Apple silicon. The fetch script pins the arm64 CEF build; Intel is on the <Link href="/roadmap">roadmap</Link>.</li>
          <li>Xcode 16 or later, for the Swift 5.10 toolchain and the macOS 14 SDK.</li>
          <li>CMake, for the CEF C++ wrapper: <code>brew install cmake</code>.</li>
          <li>About 1 GB of disk for the CEF distribution and build products.</li>
        </ul>

        <h2>Build and run</h2>
        <pre><code>{`git clone ${site.githubUrl}.git
cd cra
scripts/build.sh      # first run fetches CEF (about 130 MB) and builds its wrapper
scripts/run.sh        # builds if needed, then opens build/Cra.app
scripts/dev.sh        # dev loop: rebuilds and relaunches on save`}</code></pre>
        <p>
          <code>scripts/build.sh debug</code> makes a debug build. <code>scripts/run.sh --rebuild</code> forces a rebuild before launching. <code>scripts/dev.sh</code> keeps a debug <code>CraDev.app</code> running and rebuilds it in a few seconds whenever a source file changes.
        </p>

        <h2>What the build script does</h2>
        <ol>
          <li>Runs <code>scripts/fetch-cef.sh</code>, which downloads the pinned CEF binary distribution into <code>vendor/cef</code> and builds <code>libcef_dll_wrapper</code> with CMake. Both steps are skipped when already done.</li>
          <li>Runs <code>swift build</code> for the three targets: <code>Cra</code> (the app), <code>CraCEF</code> (the Objective-C++ bridge) and <code>CraHelper</code> (the Chromium subprocess).</li>
          <li>Stages <code>Cra.app</code> with the framework and five helper apps, one per Chromium process type: default, Alerts, GPU, Plugin and Renderer.</li>
          <li>Ad-hoc signs everything, innermost first, then syncs the bundle into <code>build/Cra.app</code> so LaunchServices keeps treating it as the same app.</li>
        </ol>

        <h2>Environment variables</h2>
        <table>
          <thead><tr><th>Variable</th><th>Default</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td><code>CRA_VERSION</code></td><td><code>0.1.0</code></td><td>Marketing version written into Info.plist</td></tr>
            <tr><td><code>CRA_BUILD</code></td><td>timestamp</td><td>Build number written into Info.plist</td></tr>
            <tr><td><code>CEF_VERSION</code></td><td>pinned in the script</td><td>Which CEF distribution to fetch</td></tr>
            <tr><td><code>CEF_ARCH</code></td><td><code>macosarm64</code></td><td>CEF architecture to fetch</td></tr>
          </tbody>
        </table>

        <h2>Layout</h2>
        <table>
          <tbody>
            <tr><td><code>Sources/Cra</code></td><td>The app: model, store, sidebar, command bar, windows, split view, import, settings</td></tr>
            <tr><td><code>Sources/CraCEF</code></td><td>Objective-C++ bridge between Swift and CEF</td></tr>
            <tr><td><code>Sources/CraHelper</code></td><td>Chromium subprocess executable</td></tr>
            <tr><td><code>docs/arc-reverse-engineering.md</code></td><td>What was learned from Arc’s data files and how</td></tr>
            <tr><td><code>brand/</code></td><td>Logo assets</td></tr>
            <tr><td><code>resources/blocklist</code></td><td>The ad and tracker domain list, with its licence notices</td></tr>
            <tr><td><code>vendor/cef</code></td><td>CEF distribution, fetched, not committed</td></tr>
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
