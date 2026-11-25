import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { pageMetadata } from "@/lib/seo";
import { SharedEaselView } from "./shared-easel";

/**
 * An Easel shared from Cra (Share Easel… on an easel's sidebar row or its Library card). The easel,
 * pictures included, is in the link after the #, which never reaches the server, so this page is
 * static and draws it in the reader's browser. Like /folder it loads no analytics
 * (components/site/analytics.tsx).
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Shared Easel",
    description: "An Easel shared from Cra. View it in any browser, or open it in Cra to keep a copy.",
    path: "/easel",
    noIndex: true,
  }),
  referrer: "no-referrer",
};

export default function SharedEaselPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] pb-[100px] md:pt-[150px]">
        <SharedEaselView />
      </main>
      <SiteFooter />
    </>
  );
}
