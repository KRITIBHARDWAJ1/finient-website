/**
 * Site header (brief p.4; NAV-03, NAV-04).
 * Desktop: logo · navigation · phone number · Talk to a partner.
 * Mobile: logo · WhatsApp icon · call icon · menu.
 * The logo PNG has a solid white background, so the header is exactly white (TD-12).
 */
import Image from "next/image";
import Link from "next/link";
import { LOGOS, SITE_NAME } from "@/lib/brand";
import { SITE } from "@/content/site";
import { Container } from "@/components/layout/container";
import { PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { ContactAction } from "./contact-action";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const logo = LOGOS.horizontalColour;
  const phone = SITE.contact.phone;

  return (
    <header className="relative z-40 border-b border-navy/10 bg-white">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" className="shrink-0 rounded-md">
          <Image
            src={logo.src}
            alt={`${SITE_NAME} home`}
            width={logo.width}
            height={logo.height}
            preload
            sizes="(min-width: 1024px) 160px, 128px"
            className="h-11 w-auto lg:h-14"
          />
        </Link>

        <DesktopNav />

        <div className="hidden items-center gap-3 xl:flex">
          {phone.kind === "confirmed" ? (
            <a href={`tel:${phone.value.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
              <PhoneIcon className="size-4" />
              {phone.value}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-navy/70">
              <PhoneIcon className="size-4" />
              <PendingMark value={phone} label="Phone" />
            </span>
          )}
          <PrimaryCtaLink />
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          <ContactAction channel="whatsapp" number={SITE.contact.whatsapp} display="icon" />
          <ContactAction channel="call" number={phone} display="icon" />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
