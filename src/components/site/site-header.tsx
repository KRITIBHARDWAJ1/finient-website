/**
 * Site header (brief p.4; NAV-03, NAV-04).
 * Desktop: logo · navigation · phone number · Talk to a partner.
 * Mobile: logo · WhatsApp icon · call icon · menu. Each icon appears only once
 * its number is confirmed; a launch build fails while either is pending.
 * The logo PNG has a solid white background, so the header is exactly white (TD-12).
 */
import Image from "next/image";
import Link from "next/link";
import { LOGOS, SITE_NAME } from "@/lib/brand";
import { SITE } from "@/content/site";
import { assertNotPendingAtLaunch } from "@/lib/launch";
import { headerActions } from "@/lib/ui/contact-actions";
import { Container } from "@/components/layout/container";
import { PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { ContactAction } from "./contact-action";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const logo = LOGOS.horizontalColour;
  const { phone, whatsapp } = SITE.contact;
  for (const number of [whatsapp, phone]) if (number.kind === "pending") assertNotPendingAtLaunch(number.id);

  return (
    <header className="relative z-40 border-b border-navy/10 bg-white">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6 xl:h-[5.25rem]">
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

        <div className="hidden items-center gap-6 xl:flex">
          {phone.kind === "confirmed" ? (
            <a
              href={`tel:${phone.value.replace(/[^\d+]/g, "")}`}
              className="inline-flex items-center gap-2 text-[0.9375rem] font-medium tabular-nums text-navy hover:text-navy/70"
            >
              <PhoneIcon className="size-4 text-gold" />
              {phone.value}
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-navy/70">
              <PhoneIcon className="size-4 text-gold" />
              <PendingMark value={phone} label="Phone" />
            </span>
          )}
          <PrimaryCtaLink className="min-h-11 px-5" />
        </div>

        <div className="flex items-center gap-1 xl:hidden">
          {headerActions(SITE.contact).map((action) => (
            <ContactAction key={action.channel} {...action} display="icon" />
          ))}
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
