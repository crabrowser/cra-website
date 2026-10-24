import type { ReactNode } from "react";
import { cn } from "cn";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { Container } from "./container";

type PageShellProps = {
  eyebrow?: string;
  title: string;
  lede?: string;
  /** Narrow (760px) for reading pages, wide (1200px) for tables and grids. */
  width?: "narrow" | "wide";
  children: ReactNode;
};

/** Shared frame for every page that is not the landing page. */
export function PageShell({ eyebrow, title, lede, width = "narrow", children }: PageShellProps) {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 pt-[120px] pb-[100px] md:pt-[150px]">
        <Container className={cn("flex flex-col gap-[16px]", width === "narrow" && "max-w-[760px]")}>
          {eyebrow ? <p className="caption text-black/50">{eyebrow}</p> : null}
          <h1 className="h2-display">{title}</h1>
          {lede ? <p className="p1-body max-w-[60ch] text-black/60">{lede}</p> : null}
        </Container>
        <Container className={cn("mt-[48px] md:mt-[64px]", width === "narrow" && "max-w-[760px]")}>{children}</Container>
      </main>
      <SiteFooter />
    </>
  );
}
