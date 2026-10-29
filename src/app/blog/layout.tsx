import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import "./blog.css";

// Wraps every /blog route in the site's header and footer. blog.css is scoped
// under `.blog-root` so it never leaks into the rest of the site, and
// `blog-root--fixed-nav` keeps the sticky table of contents clear of the fixed
// header (see `--blog-nav-offset` in blog.css).
export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div id="main" className="blog-root blog-root--fixed-nav flex-1">
        {children}
      </div>
      <SiteFooter />
    </>
  );
}
