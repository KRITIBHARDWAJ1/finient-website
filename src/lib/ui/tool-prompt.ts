/**
 * The small "try the tool" card that appears once a visitor is halfway down
 * a page. Which tool each page suggests, when the card shows, and how its
 * dismissal is remembered for the rest of the visit.
 */

/** The page that suggests a tool, and the tool it suggests. */
export const TOOL_PROMPTS = {
  home: "/tools/finance-health-check",
  "capital-advisory": "/tools/business-loan-eligibility",
  "cfo-services": "/tools/finance-health-check",
  compliance: "/tools/compliance-calendar",
} as const;

export type ToolPromptPage = keyof typeof TOOL_PROMPTS;

/** How far down the page the visitor has scrolled, 0 to 1. A page that doesn't scroll never counts as read. */
export function scrollProgress(scrollY: number, viewportHeight: number, documentHeight: number): number {
  const scrollable = documentHeight - viewportHeight;
  if (!(scrollable > 0)) return 0;
  return Math.min(1, Math.max(0, scrollY / scrollable));
}

export const PROMPT_THRESHOLD = 0.5;

export function shouldShowPrompt(state: { readonly progress: number; readonly dismissed: boolean; readonly overForbidden: boolean }): boolean {
  return state.progress >= PROMPT_THRESHOLD && !state.dismissed && !state.overForbidden;
}

/** One key for every page: closing the card once keeps it closed for the visit. */
export const PROMPT_DISMISSED_KEY = "finient:tool-prompt-dismissed";

type SessionStore = Pick<Storage, "getItem" | "setItem">;

/** Storage can be unavailable (privacy modes, blocked cookies); then nothing is remembered and nothing breaks. */
export function isPromptDismissed(store: SessionStore | undefined): boolean {
  try {
    return store?.getItem(PROMPT_DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function rememberPromptDismissed(store: SessionStore | undefined): void {
  try {
    store?.setItem(PROMPT_DISMISSED_KEY, "1");
  } catch {
    // Nothing to do: the card simply stays closed until the page changes.
  }
}
