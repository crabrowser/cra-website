/**
 * Variant B of the home page's Arc section (the A/B test in src/components/sections/arc-section.tsx):
 * Arc's features by Arc's names, each with a check and a few words on what it is in Cra. Every
 * item is something the app does today (checked against the app's docs/arc-parity.md and its
 * source); `missing` keeps the claim honest about what Cra leaves out, as `arc.notYet` does for A.
 * No numbers and no key caps here. Imports nothing, so `node --test` reads it directly.
 */
export const arcChecklist = {
  eyebrow: "Coming from Arc",
  heading: "Everything Arc does, one to one",
  lede: "Cra is a one-to-one replacement for Arc: the same sidebar, the same features, in the same places.",
  /** A pill under the lede, to the Arc import guide. */
  importLink: { label: "Bring your Arc spaces over in one go", href: "/move-from-arc" },
  items: [
    { title: "Spaces and profiles", line: "Each space with its own colour, icon and pinned tabs, and its own profile if you want one." },
    { title: "Pinned tabs that go home", line: "Wander off from a pinned page and one click takes the tab back." },
    { title: "Favorites", line: "The grid at the top, a different set in every space." },
    { title: "Today tabs that archive themselves", line: "Gone after 12 hours to 30 days, and still in the archive." },
    { title: "Command bar", line: "Tabs, archive, history and every action, ranked by what you pick." },
    { title: "Peek", line: "Read a link in a card over the page, then let it go." },
    { title: "Little Arc", line: "Little Windows: links from other apps open small, one move from a space." },
    { title: "Split View", line: "Up to four pages in one tab, side by side or stacked." },
    { title: "Boosts", line: "Restyle any site with colours, fonts and Zap, or your own CSS and JavaScript." },
    { title: "Easels", line: "A canvas for captures, pictures, text and arrows." },
    { title: "Live Folders", line: "Your GitHub and GitLab pull requests, kept up to date in the sidebar." },
    { title: "Air Traffic Control", line: "Links from other apps go to the space you choose." },
    { title: "Library", line: "Archive, downloads, media, easels and boosts, one swipe past your first space." },
    { title: "Picture in Picture", line: "Leave a playing video and it floats on its own." },
    { title: "Arc’s themes", line: "Arc’s colour pad, gradients and grain, with Auto themes for light and dark." },
    { title: "Import from Arc", line: "Spaces, pinned tabs, folders, favorites, archive and Air Traffic Control routes." },
  ],
  missing: [
    { title: "Notes", line: "Arc stopped making them; Easels hold text, pictures and drawings instead." },
    {
      title: "Arc Max’s cloud AI",
      line: "No ChatGPT in the command bar. Tidy Tabs, Ask on Page, 5-Second Previews and Instant Links run on your Mac’s own Apple Intelligence; nothing goes to an AI server.",
    },
  ],
  missingLabel: "Not in Cra",
} as const;
