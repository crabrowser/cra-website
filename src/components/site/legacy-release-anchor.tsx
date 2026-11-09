"use client";

import { useEffect } from "react";

/**
 * Links from before each release had a page point at /release-notes#v0.1.30.
 * The fragment never reaches the server, so this sends them on from the browser.
 */
export function LegacyReleaseAnchor({ paths }: { paths: Record<string, string> }) {
  useEffect(() => {
    const version = window.location.hash.match(/^#v(\d+\.\d+\.\d+)$/)?.[1];
    const path = version ? paths[version] : undefined;
    if (path && path !== window.location.pathname) window.location.replace(path);
  }, [paths]);
  return null;
}
