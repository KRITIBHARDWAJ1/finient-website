/**
 * Site footer (brief p.4 and p.42; NAV-06, LEG-01, LEG-02).
 *
 * Layout (TD-27): the brand block (logo, the approved one-line description
 * GEN-11, the primary action) beside three link columns: Services (with
 * Industries), Tools (the sample MIS and the six tools) and Company. Below,
 * the registered office and the legal block, set smaller and calmer. The
 * reversed logo PNG has a solid navy background, so the footer stays exact
 * brand navy (TD-12).
 *
 * Only verified details and working links are shown. Links appear only when
 * their page is live (TD-24); details still pending (phone, email, hours, map,
 * social links, GSTIN: D4, D6, D7) are left out rather than shown as
 * placeholders. The launch guard still covers them (TD-23): a launch build
 * fails while any of them is pending, so the public footer can't go live
 * without its contact details.
 */
import Image from "next/image";
import Link from "next/link";
import { LOGOS, ONE_LINE_DESCRIPTION, SITE_NAME } from "@/lib/brand";
import { FOOTER_COLUMNS, LEGAL_LINKS, isLive } from "@/content/navigation";
import { FOOTER_LEGAL } from "@/content/legal";
import { SITE } from "@/content/site";
import type { Copy, Field } from "@/content/types/common";
import { isRouteLive } from "@/lib/routes";
import { assertNotPendingAtLaunch } from "@/lib/launch";
import { Container } from "@/components/layout/container";
import { PrimaryCtaLink } from "@/components/ui/button";

const LINK = "text-cream/75 transition-colors hover:text-white";

/**
 * The legal identity line from legal.ts, up to the first detail still
 * pending (the GSTIN, D4), which is left out with its label; the launch guard
 * still fires for it. "Finient Growth Advisory LLP · LLPIN … · Registered
 * office: …" stays word for word.
 */
function verifiedIdentityLine(copy: Copy): string {
  if (typeof copy === "string") return copy;
  const firstPending = copy.findIndex((part) => typeof part !== "string");
  if (firstPending === -1) return copy.join("");
  for (const part of copy.slice(firstPending)) if (typeof part !== "string") assertNotPendingAtLaunch(part.id);
  // Drop the label right before the pending value (e.g. " · GSTIN ").
  return (copy.slice(0, firstPending - 1) as string[]).join("");
}

/** A footer link is shown only when it is in the current phase and its page exists. */
const shown = (link: { readonly href: string; readonly phase: number }) => isLive(link) && isRouteLive(link.href);

/** Launch guard for details the footer leaves out while they are pending. */
function guard(field: Field<unknown>) {
  if (field.kind === "pending") assertNotPendingAtLaunch(field.id);
  return field.kind === "confirmed";
}

export function SiteFooter() {
  const logo = LOGOS.horizontalReversed;
  const { contact, social } = SITE;
  const phone = guard(contact.phone) && contact.phone.kind === "confirmed" ? contact.phone.value : null;
  const email = guard(contact.email) && contact.email.kind === "confirmed" ? contact.email.value : null;
  const hours = guard(contact.hours) && contact.hours.kind === "confirmed" ? contact.hours.value : null;
  const mapUrl = guard(contact.mapUrl) && contact.mapUrl.kind === "confirmed" ? contact.mapUrl.value : null;
  const socialLinks = guard(social) && social.kind === "confirmed" ? social.value : [];
  const identity = verifiedIdentityLine(FOOTER_LEGAL.identityLine);
  const legalLinks = LEGAL_LINKS.filter(shown);

  return (
    <footer className="surface-dark bg-navy text-cream">
      <Container className="pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-xs">
              <Image src={logo.src} alt={`${SITE_NAME} home`} width={logo.width} height={logo.height} sizes="192px" className="h-14 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm text-[1.0625rem] leading-7 text-cream/80">{ONE_LINE_DESCRIPTION}</p>
            <div className="mt-7">
              <PrimaryCtaLink surface="dark" />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-6">
            {FOOTER_COLUMNS.map((column) => {
              const links = column.links.filter(shown);
              if (!links.length) return null;
              return (
                <nav key={column.title} aria-label={`Footer: ${column.title}`}>
                  <h2 className="text-[0.9375rem] font-semibold uppercase tracking-[0.12em] text-gold">{column.title}</h2>
                  <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className={`${LINK} inline-block py-0.5`}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })}
          </div>
        </div>

        {/* Contact: verified details only; nothing renders here until they are confirmed. */}
        <div className="mt-14 grid empty:hidden gap-8 border-t border-cream/12 pt-10 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {phone || email || hours || mapUrl ? (
            <div className="lg:col-span-4">
              <h2 className="text-[0.9375rem] uppercase tracking-[0.12em] text-cream/70">Talk to us</h2>
              <ul className="mt-2 space-y-1 leading-6 text-cream/90">
                {phone ? (
                  <li>
                    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={LINK}>
                      {phone}
                    </a>
                  </li>
                ) : null}
                {email ? (
                  <li>
                    <a href={`mailto:${email}`} className={LINK}>
                      {email}
                    </a>
                  </li>
                ) : null}
                {hours ? <li className="text-cream/70">{hours}</li> : null}
                {mapUrl ? (
                  <li>
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                      View the office on a map
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          ) : null}
          {socialLinks.length ? (
            <div className="lg:col-span-4">
              <h2 className="text-[0.9375rem] uppercase tracking-[0.12em] text-cream/70">Follow</h2>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {socialLinks.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Legal block (LEG-01/02). The legal-review requirement (D8) is tracked internally, not shown on the site. */}
        <div className="mt-10 grid gap-6 border-t border-cream/12 pb-28 pt-8 text-[0.9375rem] leading-6 text-cream/70 lg:grid-cols-12 lg:gap-10 xl:pb-12">
          <div className="lg:col-span-9">
            <p className="font-medium text-cream/85">{identity}</p>
            {FOOTER_LEGAL.paragraphs.map((text) => (
              <p key={text} className="mt-2 max-w-4xl">
                {text}
              </p>
            ))}
          </div>
          {legalLinks.length ? (
            <ul className="flex flex-wrap content-start gap-x-6 gap-y-2 lg:col-span-3 lg:flex-col lg:items-end">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/70 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
