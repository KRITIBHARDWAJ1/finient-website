/**
 * Site footer (brief p.4 and p.42; NAV-06, LEG-01, LEG-02).
 * Four groups: Services · Tools · Company · Contact; social links; then the
 * legal block on every page. Contact details and social links are shown only
 * once confirmed; until then they are marked placeholders (site.ts, D6/D7).
 *
 * Layout (TD-27): a brand statement (logo, the approved one-line description
 * GEN-11, the primary action) beside the three link columns; contact details
 * as a labelled strip between hairlines; then social links and the legal
 * block, set smaller and calmer. The reversed logo PNG has a solid navy
 * background, so the footer stays exact brand navy (TD-12).
 */
import Image from "next/image";
import Link from "next/link";
import { LOGOS, ONE_LINE_DESCRIPTION, SITE_NAME } from "@/lib/brand";
import { FOOTER_COLUMNS, LEGAL_LINKS, isLive } from "@/content/navigation";
import { FOOTER_LEGAL } from "@/content/legal";
import { SITE, formatAddress } from "@/content/site";
import type { Field } from "@/content/types/common";
import { Container } from "@/components/layout/container";
import { CopyText, PendingMark } from "@/components/content/pending";
import { PrimaryCtaLink } from "@/components/ui/button";
import { SmartLink } from "@/components/ui/smart-link";

const LINK = "text-cream/75 transition-colors hover:text-white";

export function SiteFooter() {
  const logo = LOGOS.horizontalReversed;
  const { contact } = SITE;

  return (
    <footer className="surface-dark bg-navy text-cream">
      <Container className="pt-20 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand statement */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block rounded-xs">
              <Image
                src={logo.src}
                alt={`${SITE_NAME} home`}
                width={logo.width}
                height={logo.height}
                sizes="208px"
                className="h-16 w-auto"
              />
            </Link>
            <p className="mt-8 max-w-md font-display text-[1.625rem] leading-[1.3] tracking-[-0.01em] text-cream/90">
              {ONE_LINE_DESCRIPTION}
            </p>
            <div className="mt-8">
              <PrimaryCtaLink surface="dark" />
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="eyebrow font-sans text-gold before:hidden">{column.title}</h2>
                <ul className="mt-5 space-y-3 text-[0.9375rem]">
                  {column.links.filter(isLive).map((link) => (
                    <li key={link.href}>
                      <SmartLink href={link.href} className={LINK} unavailableClassName="hover:text-cream/75">
                        {link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Contact strip */}
        <div className="mt-16 border-y border-cream/12 py-10">
          <h2 className="eyebrow font-sans text-gold before:hidden">
            <SmartLink href="/contact" className="hover:text-white" unavailableClassName="hover:text-gold">
              Contact
            </SmartLink>
          </h2>
          <dl className="mt-6 grid gap-x-8 gap-y-6 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-6">
            <ContactRow term="Address" field={contact.officeAddress} format={formatAddress} className="lg:col-span-2" />
            <ContactRow term="Phone" field={contact.phone} format={(v) => v} href={(v) => `tel:${v.replace(/[^\d+]/g, "")}`} />
            <ContactRow term="Email" field={contact.email} format={(v) => v} href={(v) => `mailto:${v}`} />
            <ContactRow term="Hours" field={contact.hours} format={(v) => v} />
            <ContactRow term="Map" field={contact.mapUrl} format={() => "View on map"} href={(v) => v} />
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-8 text-sm">
          {SITE.social.kind === "confirmed" ? (
            SITE.social.value.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                {s.label}
              </a>
            ))
          ) : (
            <PendingMark value={SITE.social} label="LinkedIn and social links" />
          )}
        </div>

        {/* Legal block (LEG-01/02). The legal-review requirement (D8) is tracked internally, not shown on the site. */}
        <div className="mt-10 grid gap-8 border-t border-cream/12 pb-28 pt-10 text-[0.8125rem] leading-6 text-cream/60 lg:grid-cols-12 xl:pb-14">
          <div className="lg:col-span-8">
            <p className="font-medium text-cream/85">
              <CopyText copy={FOOTER_LEGAL.identityLine} />
            </p>
            {FOOTER_LEGAL.paragraphs.map((text) => (
              <p key={text} className="mt-3 max-w-3xl">
                {text}
              </p>
            ))}
          </div>
          <ul className="flex flex-wrap content-start gap-x-6 gap-y-3 lg:col-span-4 lg:flex-col lg:items-end">
            {LEGAL_LINKS.filter(isLive).map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href} className="text-cream/70 hover:text-white" unavailableClassName="hover:text-cream/70">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

function ContactRow<T>({
  term,
  field,
  format,
  href,
  className = "",
}: {
  term: string;
  field: Field<T>;
  format: (value: T) => string;
  href?: (value: T) => string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="text-xs uppercase tracking-[0.14em] text-cream/50">{term}</dt>
      <dd className="mt-2 leading-6 text-cream/90">
        {field.kind === "pending" ? (
          <PendingMark value={field} label={term} />
        ) : href ? (
          <a href={href(field.value)} className="hover:text-white">
            {format(field.value)}
          </a>
        ) : (
          format(field.value)
        )}
      </dd>
    </div>
  );
}
