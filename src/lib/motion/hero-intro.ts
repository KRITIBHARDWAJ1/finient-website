/**
 * The homepage hero's opening sequence plays once per browser session, and
 * never for visitors who ask for reduced motion or less data.
 *
 * The decision has to be made before first paint, otherwise the hero would
 * render in its final state and then jump back to the start of the intro.
 * So it ships as a tiny inline script (HERO_INTRO_SCRIPT) that marks <html>
 * with `data-hero-intro="play"`; the CSS hides the animated parts only while
 * that attribute is present, and the client timeline takes over from there.
 */

export const HERO_INTRO_ATTRIBUTE = "data-hero-intro";
export const HERO_INTRO_STORAGE_KEY = "finient:hero-intro";

export interface IntroEnvironment {
  readonly reducedMotion: boolean;
  readonly saveData: boolean;
  /** The session's stored value for HERO_INTRO_STORAGE_KEY, or null when unset. */
  readonly storedValue: string | null;
}

export function shouldPlayIntro({ reducedMotion, saveData, storedValue }: IntroEnvironment): boolean {
  return !reducedMotion && !saveData && storedValue === null;
}

/** Records that the intro has played, so later visits in this session show the hero at once. */
export function markIntroPlayed(storage: Pick<Storage, "setItem">): void {
  try {
    storage.setItem(HERO_INTRO_STORAGE_KEY, "played");
  } catch {
    // Storage can be blocked (private modes, strict settings); the intro may then replay.
  }
}

/**
 * Inline, pre-paint version of shouldPlayIntro. It must stay self-contained
 * and in step with the function above; tests run both against the same cases.
 */
export const HERO_INTRO_SCRIPT = `(function(){try{var w=window,stored=w.sessionStorage.getItem(${JSON.stringify(
  HERO_INTRO_STORAGE_KEY,
)});var reduced=w.matchMedia("(prefers-reduced-motion: reduce)").matches;var save=!!(w.navigator.connection&&w.navigator.connection.saveData);if(!reduced&&!save&&stored===null)document.documentElement.setAttribute(${JSON.stringify(
  HERO_INTRO_ATTRIBUTE,
)},"play")}catch(e){}})();`;
