/** Where Cra is going. Statuses are honest; dates are not promised. */

export type RoadmapStatus = "shipped" | "next" | "later" | "not-planned";

export type RoadmapItem = { title: string; body: string; status: RoadmapStatus };

export const roadmapStatuses: Record<RoadmapStatus, { label: string; blurb: string }> = {
  shipped: { label: "Shipped", blurb: "In the current build." },
  next: { label: "Next", blurb: "Being worked on now." },
  later: { label: "Later", blurb: "Wanted, not started." },
  "not-planned": { label: "Not planned", blurb: "Asked for, deliberately left out." },
};

export const roadmap: readonly RoadmapItem[] = [
  { status: "shipped", title: "Spaces, pinned tabs, favorites, folders", body: "The sidebar model, with per-space Today lists and colour themes." },
  { status: "shipped", title: "Command bar with learned ranking", body: "Open tabs, archive, history, popular domains and actions in one box." },
  { status: "shipped", title: "Auto-archive and the Library", body: "Closed tabs are kept, searchable, and restorable." },
  { status: "shipped", title: "Import from Arc and Dia", body: "Sidebar, archive and settings, with merging by space name." },
  { status: "shipped", title: "Optional account", body: "Settings sync and sidebar backups when signed in." },
  { status: "next", title: "Notarized builds", body: "Signed with a Developer ID so a regular download opens with no approval in System Settings." },
  { status: "next", title: "Split view", body: "Two tabs side by side inside one window, remembered per space." },
  { status: "next", title: "Little windows", body: "Links from other apps open in a small, disposable window that can be promoted into a space." },
  { status: "later", title: "Intel builds", body: "The build script pins Apple silicon today." },
  { status: "later", title: "GitHub live folders", body: "A folder that fills itself with your open pull requests, review requests and assigned issues, and empties as they close. Sign in with GitHub once; the folder stays current in every space." },
  { status: "later", title: "Per-site styling", body: "Small CSS and JavaScript tweaks per site, stored with the space." },
  { status: "later", title: "Picture in picture", body: "Pop a video out of its tab." },
  { status: "later", title: "Sidebar sync", body: "Live sync of the sidebar between Macs, beyond the current backups." },
  { status: "not-planned", title: "Windows or Linux", body: "Cra is AppKit and SwiftUI around CEF. A port would be a different app." },
  { status: "not-planned", title: "Built-in AI assistant", body: "Cra stays a browser. Use the sites you already use." },
  { status: "not-planned", title: "Telemetry", body: "There is nothing to turn off." },
];
