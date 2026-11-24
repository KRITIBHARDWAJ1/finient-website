/**
 * Helpers for <Tabs> (CAP-02): DOM ids, which tab a URL selects, arrow-key
 * movement, and the small inline script that applies a ?tab= link before the
 * page paints, so a direct link never flashes the default tab (TD-21).
 */

export interface TabDomIds {
  readonly tab: string;
  readonly panel: string;
}

export function tabDomIds(groupId: string, tabId: string): TabDomIds {
  return { tab: `${groupId}-tab-${tabId}`, panel: `${groupId}-panel-${tabId}` };
}

/** The tab named in the URL if it exists, otherwise the default. */
export function resolveActiveTab(fromUrl: string | null, ids: readonly string[], fallback: string): string {
  return fromUrl !== null && ids.includes(fromUrl) ? fromUrl : fallback;
}

/**
 * Index of the tab to move to for a key press (WAI-ARIA tabs pattern):
 * Left/Right wrap around, Home/End jump to the ends. Null for other keys.
 */
export function nextTabIndex(current: number, key: string, count: number): number | null {
  switch (key) {
    case "ArrowRight":
      return (current + 1) % count;
    case "ArrowLeft":
      return (current - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

/**
 * Inline script placed right after the server-rendered tabs. It runs during
 * HTML parsing, before first paint and before React loads, and switches the
 * static markup to the tab named in the URL. Values are JSON-encoded with "<"
 * escaped, so nothing can break out of the <script> element.
 */
export function prePaintTabScript(groupId: string, param: string, ids: readonly string[]): string {
  const json = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
  return (
    `(function(){var g=${json(groupId)},p=${json(param)},ids=${json(ids)};` +
    `var v=new URLSearchParams(location.search).get(p);if(!v||ids.indexOf(v)<0)return;` +
    `ids.forEach(function(id){var on=id===v,t=document.getElementById(g+"-tab-"+id),` +
    `n=document.getElementById(g+"-panel-"+id);` +
    `if(t){t.setAttribute("aria-selected",on?"true":"false");t.tabIndex=on?0:-1;}if(n){n.hidden=!on;}});})();`
  );
}
