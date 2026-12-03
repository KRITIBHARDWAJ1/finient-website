"use server";

/**
 * Enquiry submission (T8). Validates on the server as well as in the browser
 * (LEAD-13), and quietly drops bot submissions (honeypot).
 *
 * Delivery is NOT connected yet: no CRM, email or WhatsApp provider is
 * configured (pending-data E1, E6, E7; `.env.example` has no live keys). So
 * this action stores nothing and sends nothing; it returns "preview", and the
 * form tells the visitor plainly that nothing was sent. When the CRM is
 * chosen, delivery goes here, and the contact page's launch guard (E1) is
 * lifted.
 */
import {
  validateIndia,
  validateUs,
  type Errors,
  type IndiaEnquiry,
  type UsEnquiry,
} from "@/lib/lead/enquiry";

export type EnquiryState =
  | { readonly status: "idle" }
  | { readonly status: "invalid"; readonly errors: Errors }
  | { readonly status: "preview" };

const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
};

export async function submitEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  // Honeypot: people never see this field; anything in it is a bot. Treat as done, send nothing.
  if (str(fd, "website")) return { status: "preview" };

  const errors =
    str(fd, "form") === "us"
      ? validateUs({
          name: str(fd, "name"),
          email: str(fd, "email"),
          firm: str(fd, "firm"),
          returns: str(fd, "returns"),
          software: str(fd, "software"),
          seats: str(fd, "seats"),
          timeZone: str(fd, "timeZone"),
          message: str(fd, "message"),
          consent: fd.get("consent") === "yes",
        } satisfies UsEnquiry)
      : validateIndia({
          name: str(fd, "name"),
          mobile: str(fd, "mobile"),
          email: str(fd, "email"),
          company: str(fd, "company"),
          city: str(fd, "city"),
          needs: fd.getAll("needs").filter((v): v is string => typeof v === "string"),
          turnover: str(fd, "turnover"),
          message: str(fd, "message"),
          consent: fd.get("consent") === "yes",
        } satisfies IndiaEnquiry);

  if (Object.keys(errors).length) return { status: "invalid", errors };

  // Not delivered anywhere yet (E1). Nothing is stored or logged.
  return { status: "preview" };
}
