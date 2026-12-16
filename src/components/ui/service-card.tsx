/**
 * Service card (HOME-07): title, the client's one-line summary, four ticks, linked to the service
 * page. The title is the link text (the brief gives no separate link label);
 * a stretched link makes the whole card clickable. The homepage lists the
 * services as an editorial index (ServiceIndex); this card is for grids on
 * other pages.
 */
import { SmartLink } from "@/components/ui/smart-link";
import { isRouteLive } from "@/lib/routes";
import type { Service } from "@/content/types/services";
import { Card } from "./card";
import { TickList } from "./tick-list";

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  // Until the service page exists (TD-24), the card is not clickable and has no hover state.
  const live = isRouteLive(service.href);
  return (
    <Card as="article" interactive={live} className="h-full">
      <Heading className="font-display text-2xl font-normal tracking-[-0.015em]">
        <SmartLink
          href={service.href}
          className="rounded-xs text-navy after:absolute after:inset-0 after:content-['']"
          unavailableClassName="after:hidden"
        >
          {service.card.title}
        </SmartLink>
      </Heading>
      <p className="mt-3 text-[0.9375rem] leading-7 text-navy/75">{service.card.summary}</p>
      <TickList items={service.card.ticks} className="mt-6 border-t border-navy/10 pt-5" />
    </Card>
  );
}
