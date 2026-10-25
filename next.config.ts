import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/release-notes/latest", destination: "/release-notes", permanent: true },
      { source: "/whats-new", destination: "/release-notes", permanent: true },
      { source: "/releases", destination: "/release-notes", permanent: true },
      { source: "/docs", destination: "/help", permanent: true },
      { source: "/faq", destination: "/help#faq", permanent: true },
      { source: "/keyboard", destination: "/shortcuts", permanent: true },
      { source: "/source", destination: "/build", permanent: true },
      { source: "/press", destination: "/brand", permanent: true },
      { source: "/logo", destination: "/brand", permanent: true },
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
