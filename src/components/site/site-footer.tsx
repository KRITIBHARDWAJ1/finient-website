/**
 * Site footer (brief p.4 and p.42; NAV-06, LEG-01, LEG-02).
 * Four columns: Services · Tools · Company · Contact; social links; then the
 * legal block on every page. Contact details and social links are shown only
 * once confirmed; until then they are marked placeholders (site.ts, D6/D7).
 * Navy background matches the reversed logo PNG exactly (TD-12).
 */
import Image from "next/image";
import Link from "next/link";
import { LOGOS, SITE_NAME } from "@/lib/brand";
import { FOOTER_COLUMNS, LEGAL_LINKS, isLive } from "@/content/navigation";
import { FOOTER_LEGAL } from "@/content/legal";
import { SITE, formatAddress } from "@/content/site";
import type { Field } from "@/content/types/common";
import { Container } from "@/components/layout/container";
import { CopyText, PendingMark } from "@/components/content/pending";
import { SmartLink } from "@/components/ui/smart-link";

export function SiteFooter() {
  const logo = LOGOS.horizontalReversed;
  const { contact } = SITE;

  return (
    <footer className="surface-dark bg-navy text-cream">
      <Container className="py-14 sm:py-16">
        <Link href="/" className="inline-block rounded-md">
          <Image
            src={logo.src}
            alt={`${SITE_NAME} home`}
            width={logo.width}
            height={logo.height}
            sizes="176px"
            className="h-14 w-auto"
          />
        </Link>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">{column.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.filter(isLive).map((link) => (
                  <li key={link.href}>
                    <SmartLink
                      href={link.href}
                      className="text-cream/85 hover:text-white hover:underline"
                      unavailableClassName="hover:no-underline hover:text-cream/85"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">
              <SmartLink href="/contact" className="hover:underline" unavailableClassName="hover:no-underline">
                Contact
              </SmartLink>
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <ContactRow term="Address" field={contact.officeAddress} format={formatAddress} />
              <ContactRow term="Phone" field={contact.phone} format={(v) => v} href={(v) => `tel:${v.replace(/[^\d+]/g, "")}`} />
              <ContactRow term="Email" field={contact.email} format={(v) => v} href={(v) => `mailto:${v}`} />
              <ContactRow term="Hours" field={contact.hours} format={(v) => v} />
              <ContactRow term="Map" field={contact.mapUrl} format={() => "View on map"} href={(v) => v} />
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 text-sm">
          {SITE.social.kind === "confirmed" ? (
            SITE.social.value.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="text-cream/85 hover:text-white hover:underline">
                {s.label}
              </a>
            ))
          ) : (
            <PendingMark value={SITE.social} label="LinkedIn and social links" />
          )}
        </div>

        {/* The legal-review requirement (D8) is tracked internally in pending-data.md, not shown on the site. */}
        <div className="mt-10 border-t border-cream/15 pt-8 text-xs leading-relaxed text-cream/75">
          <p className="font-medium text-cream/90">
            <CopyText copy={FOOTER_LEGAL.identityLine} />
          </p>
          {FOOTER_LEGAL.paragraphs.map((text) => (
            <p key={text} className="mt-2 max-w-4xl">
              {text}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.filter(isLive).map((link) => (
              <li key={link.href}>
                <SmartLink
                  href={link.href}
                  className="hover:text-white hover:underline"
                  unavailableClassName="hover:no-underline hover:text-cream/75"
                >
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
}: {
  term: string;
  field: Field<T>;
  format: (value: T) => string;
  href?: (value: T) => string;
}) {
  return (
    <div>
      <dt className="text-cream/60">{term}</dt>
      <dd className="mt-0.5 text-cream/90">
        {field.kind === "pending" ? (
          <PendingMark value={field} label={term} />
        ) : href ? (
          <a href={href(field.value)} className="hover:text-white hover:underline">
            {format(field.value)}
          </a>
        ) : (
          format(field.value)
        )}
      </dd>
    </div>
  );
}
