import { IntentLink } from "./intent-link";
import { Container } from "./container";
import { FeaturedOn } from "./featured-on";
import { LogoMark } from "./logo";
import { footer, site } from "@/content/site";

/** Mono, uppercase, 13px with wide tracking, like the reference footer. */
export function SiteFooter() {
  return (
    <footer role="contentinfo" className="relative z-[1] bg-background">
      <Container className="caption pt-[60px] pb-[30px] text-black/85">
        <nav
          aria-label="Footer links"
          className="grid w-full grid-cols-2 gap-[40px] border-b border-black/10 pb-[20px] md:flex md:justify-between md:gap-[80px] lg:justify-start"
        >
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h3 className="caption">{col.title}</h3>
              <ul className="mt-[10px] flex flex-col gap-[10px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <IntentLink href={link.href} className="text-black/50 transition-colors duration-200 hover:text-black/85">
                        {link.label}
                      </IntentLink>
                    ) : (
                      <a href={link.href} target="_blank" rel="noreferrer" className="text-black/50 transition-colors duration-200 hover:text-black/85">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <FeaturedOn className="col-span-2 min-w-0 md:ml-auto md:w-[260px]" />
        </nav>
        <div className="flex flex-col gap-[20px] pt-[20px] text-black/50 md:flex-row md:items-end md:justify-between">
          <p className="flex flex-col gap-[4px]">
            <span>{footer.credit[0]}</span>
            <span>{footer.credit[1]}</span>
          </p>
          <p className="flex flex-col gap-[4px] md:text-right">
            <span>
              © {site.year} {site.name}
            </span>
            <span>Not affiliated with The Browser Company</span>
          </p>
        </div>
        <div className="mt-[60px] flex justify-center text-black/85">
          <LogoMark tone="mono" className="size-10" />
        </div>
      </Container>
    </footer>
  );
}
