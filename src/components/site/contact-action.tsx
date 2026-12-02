/**
 * Phone and WhatsApp actions (NAV-04, NAV-05, LEAD-02). A confirmed number
 * becomes a real tel: / wa.me link; a pending one renders a marked,
 * non-clickable placeholder (never a "#" link, REF-02). Numbers: site.ts (D6).
 */
import type { ReactNode } from "react";
import type { Field } from "@/content/types/common";
import { ChatIcon, PhoneIcon } from "@/components/ui/icons";
import { assertNotPendingAtLaunch } from "@/lib/launch";

type Channel = "call" | "whatsapp";

const LABEL: Record<Channel, string> = { call: "Call", whatsapp: "WhatsApp" };

function href(channel: Channel, number: string): string {
  const digits = number.replace(/[^\d+]/g, "");
  return channel === "call" ? `tel:${digits}` : `https://wa.me/${digits.replace(/^\+/, "")}`;
}

/**
 * @param display "icon": square icon button (mobile header).
 *                "button": icon + label, full height (mobile bottom bar).
 */
export function ContactAction({
  channel,
  number,
  display,
  className = "",
}: {
  channel: Channel;
  number: Field<string>;
  display: "icon" | "button";
  className?: string;
}) {
  const icon: ReactNode = channel === "call" ? <PhoneIcon /> : <ChatIcon />;
  const shape =
    display === "icon"
      ? "size-11 justify-center rounded-full"
      : "min-h-11 justify-center gap-2 rounded-xs px-4 text-[0.9375rem] font-medium";

  if (number.kind === "pending") {
    assertNotPendingAtLaunch(number.id); // TD-23: never publish a placeholder number

    return (
      <span
        data-pending={number.id}
        title={`${LABEL[channel]} number pending client input (${number.id})`}
        className={`inline-flex items-center border border-dashed border-gold text-navy/60 ${shape} ${className}`}
      >
        {icon}
        {display === "button" ? <span>{LABEL[channel]}</span> : null}
        <span className="sr-only">{`${LABEL[channel]}: number pending client input ${number.id}`}</span>
      </span>
    );
  }

  return (
    <a
      href={href(channel, number.value)}
      className={`inline-flex items-center border border-navy/20 text-navy hover:bg-navy/5 ${shape} ${className}`}
      {...(channel === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon}
      {display === "button" ? <span>{LABEL[channel]}</span> : <span className="sr-only">{LABEL[channel]}</span>}
    </a>
  );
}
