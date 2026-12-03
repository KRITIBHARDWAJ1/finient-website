/**
 * Which contact action sits beside "Talk to a partner" in the phone bar.
 * WhatsApp when its number is confirmed, otherwise Call when the phone number
 * is, otherwise none: the primary button then spans the bar. A pending number
 * never becomes a button.
 */
import type { ConfirmedValue, Field } from "../../content/types/common.ts";

export type BarAction = { readonly channel: "whatsapp" | "call"; readonly number: ConfirmedValue<string> } | null;

export function mobileBarAction(contact: { readonly whatsapp: Field<string>; readonly phone: Field<string> }): BarAction {
  if (contact.whatsapp.kind === "confirmed") return { channel: "whatsapp", number: contact.whatsapp };
  if (contact.phone.kind === "confirmed") return { channel: "call", number: contact.phone };
  return null;
}
