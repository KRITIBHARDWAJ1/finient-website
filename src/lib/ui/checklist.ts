/**
 * "Sound familiar?" checklist. Each ticked item fills one bar of the meter;
 * from THRESHOLD ticks the filled bars turn gold and the closing line
 * ("If two of these apply to you, we should talk.") lights up.
 */

/** The closing line's own number: "If two of these apply to you". */
export const CHECKLIST_THRESHOLD = 2;

export type MeterBar = "empty" | "filled" | "lit";

export interface ChecklistState {
  readonly count: number;
  readonly lit: boolean;
  readonly bars: readonly MeterBar[];
}

export function checklistState(ticked: readonly boolean[]): ChecklistState {
  const count = ticked.filter(Boolean).length;
  const lit = count >= CHECKLIST_THRESHOLD;
  const bars = ticked.map((_, i): MeterBar => (i >= count ? "empty" : lit ? "lit" : "filled"));
  return { count, lit, bars };
}
