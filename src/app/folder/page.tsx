import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { pageMetadata } from "@/lib/seo";
import { SharedFolderView } from "./shared-folder";

/**
 * A folder shared from Cra (Share Folder…, cra #357). The folder is in the link after the #, which
 * never reaches the server, so this page is static and fills itself in the reader's browser. It
 * loads no analytics (components/site/analytics.tsx skips /folder): Phantom reports the full URL
 * and outbound clicks, which here are the folder itself.
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Shared Folder",
    description: "A folder of tabs shared from Cra. Open one, or all of them, in any browser.",
    path: "/folder",
    noIndex: true,
  }),
  referrer: "no-referrer",
};

export default function FolderPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] pb-[100px] md:pt-[150px]">
        <SharedFolderView />
      </main>
      <SiteFooter />
    </>
  );
}
