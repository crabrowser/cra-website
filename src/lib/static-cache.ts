/**
 * How long browsers keep the files in public/. Without this Vercel tells them to ask again on every
 * page view, and each of those is a billed CDN request. Only files match, never the pages that
 * share a folder's name (/download, /iphone).
 */
const cacheControl = (value: string) => [{ key: "Cache-Control", value }];

export const staticCacheHeaders = [
  // Picture sheets are named after their contents, so a file never changes.
  { source: "/sheets/:file(.+\\.webp)", headers: cacheControl("public, max-age=31536000, immutable") },
  // Icons, portraits and screenshots. A new picture gets a new name: browsers keep the old one for 30 days.
  {
    source: "/:folder(mockups|love|iphone|download)/:file(.+\\.(?:png|jpg|webp))",
    headers: cacheControl("public, max-age=2592000"),
  },
  // Clips and stills are sometimes recorded again under the same name.
  {
    source: "/:folder(releases|features|hero|brand|boosts)/:file(.+\\.(?:png|jpg|webp|svg|mp4))",
    headers: cacheControl("public, max-age=86400"),
  },
  // The tab icons and the web manifest, which browsers otherwise ask for on every page.
  {
    source: "/:file(icon\\.svg|favicon\\.ico|icon-192\\.png|icon-512\\.png|apple-icon|manifest\\.webmanifest)",
    headers: cacheControl("public, max-age=86400"),
  },
];
