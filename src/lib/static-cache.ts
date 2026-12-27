/**
 * How long browsers keep the files in public/. Without this Vercel tells them to ask again on every
 * page view, and each of those is a billed CDN request. Only files with an extension match, never the
 * pages that share a folder's name (/download, /iphone).
 */
const cacheControl = (value: string) => [{ key: "Cache-Control", value }];

export const staticCacheHeaders = [
  // Icons, portraits and screenshots. A new picture gets a new name: browsers keep the old one for 30 days.
  {
    source: "/:folder(mockups|love|iphone|download)/:file(.+\\.(?:png|jpg|webp))",
    headers: cacheControl("public, max-age=2592000"),
  },
  // Clips and stills are sometimes recorded again under the same name.
  {
    source: "/:folder(releases|features)/:file(.+\\.(?:png|jpg|webp|mp4))",
    headers: cacheControl("public, max-age=86400"),
  },
];
