/**
 * Page metadata from the brief's SEO table (SEO-03, content/seo.ts): absolute
 * title (the brief's titles already end in "| Finient"), description and a
 * canonical path. The site stays noindex until launch (root layout, NFR-06).
 *
 * TD-23 applies to metadata too: a description that still contains a pending
 * value renders with its bracketed text on previews, and a launch build fails
 * rather than publishing it.
 */
import type { Metadata } from "next";
import { SEO, type SeoRoute } from "../../content/seo.ts";
import { copyToText } from "../content/copy.ts";
import { hasPending } from "../content/faq.ts";
import { assertNotPendingAtLaunch } from "../launch.ts";

export function pageMetadata(route: SeoRoute): Metadata {
  const seo = SEO[route];
  for (const copy of [seo.title, seo.description]) {
    if (hasPending(copy) && typeof copy !== "string") {
      for (const part of copy) if (typeof part !== "string") assertNotPendingAtLaunch(part.id);
    }
  }
  return {
    title: { absolute: copyToText(seo.title) },
    description: copyToText(seo.description),
    ...(seo.keywords ? { keywords: [...seo.keywords] } : {}),
    alternates: { canonical: route },
  };
}
