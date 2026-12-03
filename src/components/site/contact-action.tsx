/**
 * Phone and WhatsApp actions (NAV-04, NAV-05, LEAD-02): a tel: or wa.me link
 * for a confirmed number. Callers leave pending numbers out
 * (src/lib/ui/contact-actions.ts), so no placeholder button is ever shown.
 */
import { ChatIcon, PhoneIcon } from "@/components/ui/icons";
import type { ContactChannel } from "@/lib/ui/contact-actions";

const LABEL: Record<ContactChannel, string> = { call: "Call", whatsapp: "WhatsApp" };

function href(channel: ContactChannel, number: string): string {
  const digits = number.replace(/[^\d+]/g, "");
  return channel === "call" ? `tel:${digits}` : `https://wa.me/${digits.replace(/^\+/, "")}`;
}

/**
 * @param display "icon": round icon button (mobile header).
 *                "button": icon + label, full height (mobile bottom bar).
 */
export function ContactAction({
  channel,
  number,
  display,
}: {
  channel: ContactChannel;
  number: string;
  display: "icon" | "button";
}) {
  const shape =
    display === "icon"
      ? "size-11 justify-center rounded-full"
      : "min-h-11 justify-center gap-2 rounded-xs px-4 text-[0.9375rem] font-medium";

  return (
    <a
      href={href(channel, number)}
      className={`inline-flex items-center border border-navy/20 text-navy hover:bg-navy/5 ${shape}`}
      {...(channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {channel === "call" ? <PhoneIcon /> : <ChatIcon />}
      {display === "button" ? <span>{LABEL[channel]}</span> : <span className="sr-only">{LABEL[channel]}</span>}
    </a>
  );
}
