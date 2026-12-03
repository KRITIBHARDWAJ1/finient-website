import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { HOME_TITLE, ONE_LINE_DESCRIPTION, SITE_NAME } from "@/lib/brand";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import "./globals.css";

// Temporary brand face until Finient supplies its fonts (pending-data D2). The width
// axis is loaded too: display headings use Archivo's wide cut.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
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
    // The homepage's pre-paint script may mark <html> for the hero intro before React hydrates.
    <html lang="en-IN" className={`${archivo.variable} h-full antialiased`} suppressHydrationWarning>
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
