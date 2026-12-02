import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { HOME_TITLE, ONE_LINE_DESCRIPTION, SITE_NAME } from "@/lib/brand";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import "./globals.css";

// TD-13: temporary font until Finient supplies its brand fonts (pending-data D2).
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// TD-27: temporary display face for H1/H2 (editorial serif), also replaced when D2 arrives.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: HOME_TITLE, // SEO-03
    template: "%s | Finient",
  },
  description: ONE_LINE_DESCRIPTION, // GEN-11
  applicationName: SITE_NAME,
  // NFR-06: keep the unfinished site out of search results. Flipped at launch (T14).
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}>
      {/* Bottom padding below xl keeps content clear of the sticky mobile/tablet bar (NAV-05). */}
      <body className="flex min-h-full flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] xl:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
