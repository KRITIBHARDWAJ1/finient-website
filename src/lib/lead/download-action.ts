"use server";

/**
 * Gated download request (brief p.28, DL-01). Validates on the server as well
 * as in the browser, and drops bot submissions (honeypot).
 *
 * Not connected yet: the files themselves are pending (sample MIS pack F4;
 * Health Check report needs the email provider, E6), and no CRM is chosen
 * (E1). So this action sends nothing, stores nothing and returns "preview";
 * the form says plainly that no file was sent.
 */
import { validateDownload, type DownloadRequest, type Errors } from "@/lib/lead/enquiry";

export type DownloadState =
  | { readonly status: "idle" }
  | { readonly status: "invalid"; readonly errors: Errors }
  | { readonly status: "preview" };

const DOWNLOADS_WITH_COMPANY = new Set(["sample-mis-pack"]);
const KNOWN = new Set(["sample-mis-pack", "health-check-report"]);

const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
};

export async function requestDownload(_prev: DownloadState, fd: FormData): Promise<DownloadState> {
  if (str(fd, "website")) return { status: "preview" };
  const download = str(fd, "download");
  if (!KNOWN.has(download)) return { status: "invalid", errors: { download: "This download is not available." } };
  const errors = validateDownload(
    {
      name: str(fd, "name"),
      email: str(fd, "email"),
      mobile: str(fd, "mobile"),
      company: str(fd, "company"),
      turnover: str(fd, "turnover"),
      consent: fd.get("consent") === "yes",
    } satisfies DownloadRequest,
    DOWNLOADS_WITH_COMPANY.has(download),
  );
  if (Object.keys(errors).length) return { status: "invalid", errors };
  // Nothing is sent, stored or logged until the files (F4) and delivery (E1, E6) exist.
  return { status: "preview" };
}
