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
  { status: "shipped", title: "Spaces, pinned tabs, favorites, folders", body: "The sidebar model, with per-space Today lists and colour themes." },
  { status: "shipped", title: "Command bar with learned ranking", body: "Open tabs, archive, history, popular domains and actions in one box." },
  { status: "shipped", title: "Auto-archive and the Library", body: "Closed tabs are kept, searchable, and restorable." },
  { status: "shipped", title: "Split view", body: "Up to four tabs side by side in one window, horizontal or vertical, kept in the sidebar like any tab." },
  { status: "shipped", title: "Little Windows", body: "Links from other apps open in a small window outside the sidebar; ⌘O moves the page into a space." },
  { status: "shipped", title: "Picture in Picture", body: "Videos pop out into a floating window, automatically when you leave a playing tab." },
  { status: "shipped", title: "Chrome extensions", body: "From the Chrome Web Store, an unpacked folder, or imported from another Chromium browser." },
  { status: "shipped", title: "Ad and tracker blocking", body: "A built-in list of more than 22,000 domains, on by default, with first-party requests left alone." },
  { status: "shipped", title: "Import from any browser", body: "Arc, Dia, Chrome, Brave, Edge, Opera, Vivaldi, Firefox, Zen and Safari, including passwords and sign-ins." },
  { status: "shipped", title: "Settings and a shortcut recorder", body: "Every shortcut is rebindable in Settings, with conflicts flagged. Default browser, Dock and open-at-login in one place." },
  { status: "next", title: "Notarized builds", body: "Signed with a Developer ID so a regular download opens with no approval in System Settings." },
  { status: "next", title: "Automatic updates", body: "Cra checks for a new build and installs it in place. Until then, rerun the install line." },
  { status: "next", title: "GitHub live folders", body: "A folder that fills itself with your open pull requests, review requests and assigned issues, and empties as they close. Sign in with GitHub once; the folder stays current in every space." },
  { status: "later", title: "Homebrew", body: "brew install --cask cra." },
  { status: "later", title: "Intel builds", body: "The build script pins Apple silicon today." },
  { status: "later", title: "Sync between Macs", body: "Spaces and settings kept in step across your Macs." },
  { status: "not-planned", title: "Windows or Linux", body: "Cra is AppKit and SwiftUI around CEF. A port would be a different app." },
  { status: "not-planned", title: "Built-in AI assistant", body: "Cra stays a browser. Use the sites you already use." },
  { status: "not-planned", title: "Telemetry", body: "There is nothing to turn off." },
];
