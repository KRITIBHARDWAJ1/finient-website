/**
 * Enquiry form rules (T8; brief p.37–38, LEAD-04…06, LEAD-11, LEG-06/07).
 * Pure functions shared by the form in the browser and the server action, so
 * both validate the same way.
 *
 * Two forms, as the brief asks:
 * - India (all "Talk to a partner" buttons): step 1 Name · Mobile (WhatsApp) ·
 *   Email · Company · City; step 2 What do you need? (chips) · Turnover band ·
 *   Message (optional); consent unticked by default.
 * - US (US Tax Preparation page only): Firm name · Returns filed last season · Tax
 *   software · Seats needed · Time zone, with name and email to reply to.
 *
 * Data minimisation (LEG-07, LEAD-11): only what the enquiry needs; never PAN,
 * Aadhaar or bank account numbers. The brief's separate optional "monthly
 * digest" tick is left out until a digest exists (FEAT-04, E8).
 */
import type { ServiceSlug } from "../../content/types/services.ts";
import { pending } from "../content/field.ts";

/**
 * No delivery route (CRM, email or WhatsApp) is connected yet. Every page that
 * shows the enquiry form checks this, so the form can't go live unconnected.
 */
export const ENQUIRY_DELIVERY = pending("E1");

export const NEEDS = [
  { id: "cfo", label: "CFO Services" },
  { id: "business-loan", label: "Business loan" },
  { id: "home-loan", label: "Home loan or LAP" },
  { id: "compliance", label: "Compliance" },
  { id: "ipo", label: "SME IPO or due diligence" },
  { id: "fundraising", label: "Fundraising" },
  { id: "us-tax", label: "US Tax Preparation" },
] as const;

export type NeedId = (typeof NEEDS)[number]["id"];

/** Brief: under 5 Cr, 5-25 Cr, 25-100 Cr, 100-250 Cr, 250 Cr+ (written in the site's ₹ style). */
export const TURNOVER_BANDS = ["Under ₹5 Cr", "₹5–25 Cr", "₹25–100 Cr", "₹100–250 Cr", "₹250 Cr+"] as const;

/** The brief's consent wording, exactly (LEAD-06). Never pre-ticked (LEG-06). */
export const CONSENT_TEXT = "I agree to Finient Growth Advisory contacting me by phone, email and WhatsApp about this enquiry.";

/** A service page's enquiry button preselects its need. */
export const SERVICE_NEED: Readonly<Record<ServiceSlug, NeedId>> = {
  "cfo-services": "cfo",
  "capital-advisory": "business-loan",
  compliance: "compliance",
  "ipo-readiness": "ipo",
  fundraising: "fundraising",
  "us-tax-outsourcing": "us-tax",
};

export function isServiceSlug(value: string | null | undefined): value is ServiceSlug {
  return !!value && Object.prototype.hasOwnProperty.call(SERVICE_NEED, value);
}

export type Errors = Partial<Record<string, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Indian mobile: 10 digits starting 6–9, with an optional +91 or 0 in front. */
export function normaliseIndianMobile(raw: string): string | null {
  const digits = raw.replace(/[\s()-]/g, "").replace(/^(\+?91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function requireText(errors: Errors, key: string, value: string, label: string, min = 2, max = 120) {
  if (!value) errors[key] = `Please enter your ${label}.`;
  else if (value.length < min) errors[key] = `Please enter your full ${label}.`;
  else if (value.length > max) errors[key] = `Please keep your ${label} under ${max} characters.`;
}

export interface IndiaEnquiry {
  readonly name: string;
  readonly mobile: string;
  readonly email: string;
  readonly company: string;
  readonly city: string;
  readonly needs: readonly string[];
  readonly turnover: string;
  readonly message: string;
  readonly consent: boolean;
}

/** Step 1: who you are. */
export function validateIndiaStep1(d: Pick<IndiaEnquiry, "name" | "mobile" | "email" | "company" | "city">): Errors {
  const e: Errors = {};
  requireText(e, "name", text(d.name), "name", 2, 80);
  if (!text(d.mobile)) e.mobile = "Please enter your mobile number.";
  else if (!normaliseIndianMobile(text(d.mobile))) e.mobile = "Please enter a 10-digit Indian mobile number.";
  if (!text(d.email)) e.email = "Please enter your email address.";
  else if (!EMAIL.test(text(d.email))) e.email = "Please enter a valid email address.";
  requireText(e, "company", text(d.company), "company name");
  requireText(e, "city", text(d.city), "city", 2, 60);
  return e;
}

/**
 * Turnover band is a business question. When the only need is a home loan or
 * LAP (individuals, salaried or self-employed: Addendum 3 Q2), it is optional.
 */
export function turnoverRequired(needs: readonly string[]): boolean {
  return !(needs.length > 0 && needs.every((n) => n === "home-loan"));
}

/** Step 2: what you need, and consent. */
export function validateIndiaStep2(d: Pick<IndiaEnquiry, "needs" | "turnover" | "message" | "consent">): Errors {
  const e: Errors = {};
  const known = new Set<string>(NEEDS.map((n) => n.id));
  if (!d.needs.length) e.needs = "Please choose at least one.";
  else if (d.needs.some((n) => !known.has(n))) e.needs = "Please choose from the list.";
  const band = text(d.turnover);
  if (band ? !(TURNOVER_BANDS as readonly string[]).includes(band) : turnoverRequired(d.needs)) e.turnover = "Please choose your turnover band.";
  if (text(d.message).length > 1000) e.message = "Please keep your message under 1,000 characters.";
  if (!d.consent) e.consent = "Please tick the box so we can contact you about this enquiry.";
  return e;
}

export function validateIndia(d: IndiaEnquiry): Errors {
  return { ...validateIndiaStep1(d), ...validateIndiaStep2(d) };
}

export interface UsEnquiry {
  readonly name: string;
  readonly email: string;
  readonly firm: string;
  readonly returns: string;
  readonly software: string;
  readonly seats: string;
  readonly timeZone: string;
  readonly message: string;
  readonly consent: boolean;
}

export const US_TIME_ZONES = ["Eastern", "Central", "Mountain", "Pacific", "Other"] as const;

export function validateUs(d: UsEnquiry): Errors {
  const e: Errors = {};
  requireText(e, "name", text(d.name), "name", 2, 80);
  if (!text(d.email)) e.email = "Please enter your email address.";
  else if (!EMAIL.test(text(d.email))) e.email = "Please enter a valid email address.";
  requireText(e, "firm", text(d.firm), "firm name");
  if (text(d.returns) && !/^\d{1,6}$/.test(text(d.returns))) e.returns = "Please enter a number, e.g. 350.";
  if (text(d.software).length > 120) e.software = "Please keep this under 120 characters.";
  if (!/^\d{1,3}$/.test(text(d.seats)) || Number(text(d.seats)) < 1) e.seats = "Please enter how many seats you need, e.g. 2.";
  if (!(US_TIME_ZONES as readonly string[]).includes(text(d.timeZone))) e.timeZone = "Please choose your time zone.";
  if (text(d.message).length > 1000) e.message = "Please keep your message under 1,000 characters.";
  if (!d.consent) e.consent = "Please tick the box so we can contact you about this enquiry.";
  return e;
}

/**
 * Gated downloads (brief p.28: name, email, mobile; the sample MIS pack also
 * asks company and turnover band, p.33). Same rules as the enquiry form.
 */
export interface DownloadRequest {
  readonly name: string;
  readonly email: string;
  readonly mobile: string;
  readonly company: string;
  readonly turnover: string;
  readonly consent: boolean;
}

export const DOWNLOAD_CONSENT_TEXT =
  "I agree to Finient Growth Advisory contacting me by phone, email and WhatsApp about this download.";

export function validateDownload(d: DownloadRequest, withCompany: boolean): Errors {
  const e: Errors = {};
  requireText(e, "name", text(d.name), "name", 2, 80);
  if (!text(d.email)) e.email = "Please enter your email address.";
  else if (!EMAIL.test(text(d.email))) e.email = "Please enter a valid email address.";
  if (!text(d.mobile)) e.mobile = "Please enter your mobile number.";
  else if (!normaliseIndianMobile(text(d.mobile))) e.mobile = "Please enter a 10-digit Indian mobile number.";
  if (withCompany) {
    requireText(e, "company", text(d.company), "company name");
    if (!(TURNOVER_BANDS as readonly string[]).includes(text(d.turnover))) e.turnover = "Please choose your turnover band.";
  }
  if (!d.consent) e.consent = "Please tick the box so we can contact you about this download.";
  return e;
}

/** Every field name the forms submit. Used by a test to prove no sensitive identifiers are collected (LEAD-11). */
export const FIELD_NAMES = [
  "form",
  "name",
  "mobile",
  "email",
  "company",
  "city",
  "needs",
  "turnover",
  "message",
  "consent",
  "firm",
  "returns",
  "software",
  "seats",
  "timeZone",
  "download",
  "website", // honeypot: hidden from people; bots fill it in
] as const;
