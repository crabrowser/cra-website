import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@/components/site/analytics";
import { site } from "@/content/site";
import "./globals.css";
import { getStarCount } from "@/lib/github";
import { StarsProvider } from "@/components/site/community-links";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s - ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  category: "technology",
  keywords: ["Cra", "browser", "macOS browser", "sidebar browser", "vertical tabs", "spaces", "split view", "ad blocker", "Arc alternative", "Dia alternative", "Chromium", "iPhone browser", "Arc Search alternative"],
  /** Safari on iPhone and iPad shows the App Store banner for Cra for iPhone. */
  itunes: { appId: "6834101298" },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${site.url}/release-notes/feed.xml` },
  },
  openGraph: { type: "website", siteName: site.name, locale: "en_GB", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#2f55f0",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Read once an hour (see getStarCount); the header shows it on every page, error pages included.
  const stars = await getStarCount();
  return (
    <html
      lang="en"
      // Keeps scroll-smooth for in-page anchors; Next turns it off during route changes.
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-[16px] focus:left-[16px] focus:z-[100] focus:rounded-full focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <StarsProvider stars={stars}>{children}</StarsProvider>
        <Analytics enabled={process.env.NODE_ENV !== "development" && !!process.env.NEXT_PUBLIC_PHANTOM_HOST} />
      </body>
    </html>
  );
}
