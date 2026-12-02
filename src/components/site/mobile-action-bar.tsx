/**
 * Sticky bottom bar on phones (brief p.4; NAV-05): WhatsApp and Talk to a
 * partner. The layout adds bottom padding below `xl` so it never covers
 * content. Respects the iPhone home-indicator area.
 */
import { SITE } from "@/content/site";
import { PrimaryCtaLink } from "@/components/ui/button";
import { ContactAction } from "./contact-action";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur xl:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <ContactAction channel="whatsapp" number={SITE.contact.whatsapp} display="button" />
        {/* Tighter padding: each half is ~160px wide on a 360px phone. */}
        <PrimaryCtaLink className="min-h-11 gap-2 px-3" />
      </div>
    </div>
  );
}
