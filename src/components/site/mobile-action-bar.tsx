/**
 * Sticky bottom bar on phones (brief p.4): WhatsApp and Talk to a partner.
 * Until the WhatsApp number is confirmed the bar offers Call instead, or only
 * Talk to a partner at full width; it never shows a button that goes nowhere.
 * A launch build fails while the WhatsApp number is pending, as the brief
 * expects it here. The layout adds bottom padding below `xl` so the bar never
 * covers content; it respects the iPhone home-indicator area.
 */
import { SITE } from "@/content/site";
import { assertNotPendingAtLaunch } from "@/lib/launch";
import { mobileBarAction } from "@/lib/ui/mobile-bar";
import { PrimaryCtaLink } from "@/components/ui/button";
import { ContactAction } from "./contact-action";

export function MobileActionBar() {
  const { whatsapp } = SITE.contact;
  if (whatsapp.kind === "pending") assertNotPendingAtLaunch(whatsapp.id);
  const action = mobileBarAction(SITE.contact);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur xl:hidden">
      <div className={`mx-auto grid max-w-md gap-2 ${action ? "grid-cols-2" : ""}`}>
        {action ? (
          <ContactAction channel={action.channel} number={action.number} display="button" />
        ) : null}
        {/* Tighter padding: each half is ~160px wide on a 360px phone. */}
        <PrimaryCtaLink className="min-h-11 gap-2 px-3" />
      </div>
    </div>
  );
}
