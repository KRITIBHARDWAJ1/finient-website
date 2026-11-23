import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { HOME_TITLE, ONE_LINE_DESCRIPTION, SITE_NAME } from "@/lib/brand";
import "./globals.css";

// TD-13: temporary font until Finient supplies its brand fonts (pending-data D2).
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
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
    <html lang="en-IN" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
