/**
 * Maps a calculator value to a slider position and back. Amount sliders use
 * a log scale so ₹10 lakh and ₹100 Cr are both reachable with a thumb; their
 * values are rounded to two significant figures, which is as fine as a drag
 * can be. The number field beside each slider takes any exact figure.
 */

export interface SliderScale {
  readonly min: number;
  readonly max: number;
  /** Log scale (min must be above zero). */
  readonly log?: boolean;
  /** Linear scales round to this step. */
  readonly step?: number;
  /** Log scales only: the leftmost position means zero. */
  readonly allowZero?: boolean;
}

export const SLIDER_STEPS = 1000;

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Two significant figures: 37,40,000 → 37,00,000. */
export function roundSignificant(n: number, figures = 2): number {
  if (n === 0 || !Number.isFinite(n)) return 0;
  const magnitude = 10 ** (Math.floor(Math.log10(Math.abs(n))) - figures + 1);
  return Math.round(n / magnitude) * magnitude;
}

export function sliderPosition(value: number, scale: SliderScale): number {
  if (!Number.isFinite(value)) return 0;
  if (!scale.log) return Math.round(((clamp(value, scale.min, scale.max) - scale.min) / (scale.max - scale.min)) * SLIDER_STEPS);
  if (scale.allowZero && value <= 0) return 0;
  const first = scale.allowZero ? 1 : 0;
  const t = Math.log(clamp(value, scale.min, scale.max) / scale.min) / Math.log(scale.max / scale.min);
  return first + Math.round(t * (SLIDER_STEPS - first));
}

export function sliderValue(position: number, scale: SliderScale): number {
  const p = clamp(Math.round(position), 0, SLIDER_STEPS);
  if (!scale.log) {
    const step = scale.step ?? 1;
    const raw = scale.min + (p / SLIDER_STEPS) * (scale.max - scale.min);
    // Strip float noise from the step multiply (0.1 × 3 = 0.30000000000000004).
    return clamp(Number((Math.round(raw / step) * step).toFixed(6)), scale.min, scale.max);
  }
  if (scale.allowZero && p === 0) return 0;
  const first = scale.allowZero ? 1 : 0;
  const t = (p - first) / (SLIDER_STEPS - first);
  return clamp(roundSignificant(scale.min * (scale.max / scale.min) ** t), scale.min, scale.max);
}
