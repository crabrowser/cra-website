import type { NextConfig } from "next";
import { releasePath, releases, releaseSlug } from "./src/content/releases";
import { clipShapeProblems } from "./src/content/release-media-rules";
import { blogRedirects } from "./src/lib/blog-redirects";
import { staticCacheHeaders } from "./src/lib/static-cache";

// A new release's clips must fill the release page's 11:7 stage; refuse to build otherwise.
const clipProblems = clipShapeProblems(releases);
if (clipProblems.length) {
  throw new Error(
    `Release clips in an odd shape (see src/content/release-media-rules.ts; record the whole clip window and encode with scripts/release-clip.sh):\n  ${clipProblems.join("\n  ")}`,
  );
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  // frame-ancestors instead of X-Frame-Options: DENY, which can't allowlist.
  // BuildHop only accepts a listing whose site renders in its live iframe
  // preview; everything else stays blocked from framing the site.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://buildhop.io https://*.buildhop.io" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Avatars, re-served from this site so visitors never load from GitHub.
  images: {
    // 31 days. Vercel bills a transformation every time a cached size expires, and Next's default is
    // 4 hours: hundreds of avatars made again six times a day. To change a picture sooner, rename it.
    minimumCacheTTL: 2_678_400,
    remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }, ...staticCacheHeaders];
  },
  async redirects() {
    return [
      { source: "/release-notes/latest", destination: "/release-notes", permanent: true },
      { source: "/whats-new", destination: "/release-notes", permanent: true },
      { source: "/releases", destination: "/release-notes", permanent: true },
      // A retitled release's old page, linked from GitHub before the title changed.
      { source: "/release-notes/0-1-38-translate-sync-and-the-whole-screen", destination: releasePath("0.1.38"), permanent: true },
      // A release by version alone (/release-notes/0.1.37, v0.1.37, 0-1-37) goes to its page.
      ...releases.flatMap((r) =>
        [r.version, `v${r.version}`, r.version.replaceAll(".", "-")].map((v) => ({
          source: `/release-notes/${v}`,
          destination: `/release-notes/${releaseSlug(r)}`,
          permanent: true,
        })),
      ),
      { source: "/docs", destination: "/help", permanent: true },
      // The app links help pages as /help/<guide>; the guides are sections of /help.
      { source: "/help/:slug", destination: "/help#:slug", permanent: false },
      { source: "/faq", destination: "/help#faq", permanent: true },
      { source: "/keyboard", destination: "/shortcuts", permanent: true },
      { source: "/source", destination: "/build", permanent: true },
      { source: "/press", destination: "/brand", permanent: true },
      { source: "/logo", destination: "/brand", permanent: true },
      // Blog posts a site page replaced (src/lib/blog-redirects.ts).
      ...Object.entries(blogRedirects).map(([slug, destination]) => ({ source: `/blog/${slug}`, destination, permanent: true })),
    ];
  },
  // The Phantom tracker, served first-party so ad blockers don't drop it. Its
  // events go through src/app/api/collect/route.ts.
  async rewrites() {
    const host = process.env.NEXT_PUBLIC_PHANTOM_HOST;
    return host ? [{ source: "/phantom.js", destination: `${host}/phantom.js` }] : [];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
