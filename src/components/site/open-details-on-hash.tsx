"use client";

import { useEffect } from "react";

/**
 * A link to /changelog#v0.1.30 lands on that release with its list of changes open,
 * though the lists start folded. Works on load and when the hash changes on the page.
 */
export function OpenDetailsOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      target.querySelectorAll("details").forEach((d) => {
        d.open = true;
      });
      // The browser scrolled before the page settled; land on the release again.
      target.scrollIntoView({ block: "start" });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
