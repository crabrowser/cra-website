import type { Metadata } from "next";
import { iphone, site } from "@/content/site";

type PageMeta = {
  title: string;
  description: string;
  /** Route path, starting with a slash. Drives the canonical URL and social URL. */
  path: string;
  noIndex?: boolean;
  /** A social image other than the site card, such as a release's first clip poster. */
  image?: { url: string; width: number; height: number; alt: string };
};

/** The social card in app/opengraph-image.jpg; its alt text is app/opengraph-image.alt.txt. */
const ogImageAlt = "Cra, the open-source Arc replacement: a native macOS browser with a sidebar instead of a tab strip";

/** Metadata for a page: title, description, canonical and social tags derived from one place. */
export function pageMetadata({ title, description, path, noIndex = false, image }: PageMeta): Metadata {
  const url = path === "/" ? "/" : path;
  const social = image ?? { url: "/opengraph-image.jpg", width: 2400, height: 1260, alt: ogImageAlt };
  const fullTitle = path === "/" ? site.title : `${title} - ${site.name}`;
  return {
    title: path === "/" ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      images: [social],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [social.url] },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/* JSON-LD builders. Each returns a plain object; render with <JsonLd data={…} />. */

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon-512.png`,
    sameAs: [site.githubUrl, site.redditUrl],
    contactPoint: [
      site.contactEmail
        ? { "@type": "ContactPoint", contactType: "customer support", email: site.contactEmail, availableLanguage: "en" }
        : { "@type": "ContactPoint", contactType: "customer support", url: site.issuesUrl, availableLanguage: "en" },
    ],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
}

export function softwareLd(releaseDate: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "BrowserApplication",
    operatingSystem: "macOS 14 or later",
    softwareVersion: site.version,
    datePublished: releaseDate,
    description: site.description,
    url: site.url,
    downloadUrl: site.dmgUrl,
    installUrl: `${site.url}/download`,
    releaseNotes: `${site.url}/release-notes`,
    screenshot: `${site.url}/opengraph-image.jpg`,
    image: `${site.url}/icon-512.png`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    isAccessibleForFree: true,
    license: site.githubUrl,
    author: { "@type": "Organization", name: site.name, url: site.url },
    featureList: [
      "Sidebar with spaces, pinned tabs, favorites and folders",
      "Command bar that searches tabs, archive, history and actions",
      "Auto-archiving of tabs with a searchable archive",
      "Split view with up to four panes",
      "Little Windows for links from other apps",
      "Picture in Picture",
      "Chrome extensions",
      "Built-in ad and tracker blocking",
      "Import from Arc, Dia, Chrome, Brave, Edge, Firefox, Safari and more",
      "Chromium engine with Chrome DevTools",
    ],
  };
}

/** Cra for iPhone (and iPad), free on the App Store. */
export function iosSoftwareLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: `${site.name} for iPhone`,
    applicationCategory: "BrowserApplication",
    operatingSystem: "iOS 17 or later",
    description: iphone.intro,
    url: `${site.url}/iphone`,
    installUrl: iphone.appStoreUrl,
    downloadUrl: iphone.appStoreUrl,
    image: `${site.url}/icon-512.png`,
    screenshot: iphone.shots.map((shot) => `${site.url}${shot.src}`),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
    isAccessibleForFree: true,
    license: site.githubUrl,
    author: { "@type": "Organization", name: site.name, url: site.url },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqLd(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function howToLd(name: string, description: string, steps: readonly string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
  };
}

export function releaseLd(version: string, date: string, title: string, summary: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${site.name} ${version}: ${title}`,
    description: summary,
    datePublished: date,
    dateModified: date,
    url: `${site.url}${path}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png` } },
    about: { "@type": "SoftwareApplication", name: site.name, softwareVersion: version },
  };
}
