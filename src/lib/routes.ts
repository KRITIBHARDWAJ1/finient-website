/**
 * Built public pages (TD-24). Links and buttons only become clickable when
 * their target is in this list, so the site never links to a page that
 * doesn't exist yet (REF-02: no dead links). Add each route when its page
 * ships; links across the header, footer and content switch on automatically.
 * Internal routes (e.g. /design-system) are not public link targets.
 */
export const LIVE_ROUTES: ReadonlySet<string> = new Set(["/"]);

/** True for an in-page anchor, an external/tel/mailto link, or a built page. */
export function isRouteLive(href: string): boolean {
  if (href.startsWith("#")) return true;
  if (/^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || "/";
  return LIVE_ROUTES.has(path);
}
