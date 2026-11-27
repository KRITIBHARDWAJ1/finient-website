/**
 * Homepage "What we do" card (HOME-07): title, one line, four ticks, linked to
 * the service page. The title is the link text (the brief gives no separate
 * link label); a stretched link makes the whole card clickable.
 */
import { SmartLink } from "@/components/ui/smart-link";
import { isRouteLive } from "@/lib/routes";
import type { Service } from "@/content/types/services";
import { Card } from "./card";
import { TickList } from "./tick-list";

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  // Until the service page exists (TD-24), the card is not clickable and has no hover lift.
  const live = isRouteLive(service.href);
  return (
    <Card as="article" interactive={live} className="h-full">
      <Heading className="text-lg">
        <SmartLink
          href={service.href}
          className="rounded-sm text-navy after:absolute after:inset-0 after:rounded-2xl after:content-[''] hover:underline"
          unavailableClassName="after:hidden hover:no-underline"
        >
          {service.card.title}
        </SmartLink>
      </Heading>
      <p className="mt-2 text-sm leading-6 text-navy/80">{service.card.oneLine}</p>
      <TickList items={service.card.ticks} className="mt-5" />
    </Card>
  );
}
