/**
 * Which phone and WhatsApp actions the header and the phone bar show. Only a
 * confirmed number becomes an action; a pending one is left out, never shown
 * as a button that goes nowhere.
 */
import type { Field } from "../../content/types/common.ts";

export type ContactChannel = "whatsapp" | "call";

export interface ContactActionTarget {
  readonly channel: ContactChannel;
  readonly number: string;
}

interface ContactNumbers {
  readonly whatsapp: Field<string>;
  readonly phone: Field<string>;
}

/** Header icons: one per confirmed number, WhatsApp first. */
export function headerActions(contact: ContactNumbers): ContactActionTarget[] {
  const actions: ContactActionTarget[] = [];
  if (contact.whatsapp.kind === "confirmed") actions.push({ channel: "whatsapp", number: contact.whatsapp.value });
  if (contact.phone.kind === "confirmed") actions.push({ channel: "call", number: contact.phone.value });
  return actions;
}

/**
 * The action beside "Talk to a partner" in the phone bar: WhatsApp, otherwise
 * Call, otherwise none (the primary button then spans the bar).
 */
export function mobileBarAction(contact: ContactNumbers): ContactActionTarget | null {
  return headerActions(contact)[0] ?? null;
}
