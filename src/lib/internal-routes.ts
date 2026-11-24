/**
 * Internal, developer-only routes (TD-19). They are never linked from the
 * navigation, must be left out of the sitemap (T12), are noindex, and are
 * unavailable on the production deployment.
 */
import type { InternalHref } from "../content/types/common.ts";

export const INTERNAL_ROUTES: readonly InternalHref[] = ["/design-system"];

/**
 * Server-side gate. Vercel sets VERCEL_ENV to "production", "preview" or
 * "development"; it is unset when running locally. Only production is blocked.
 */
export function internalRoutesEnabled(vercelEnv: string | undefined): boolean {
  return vercelEnv !== "production";
}
