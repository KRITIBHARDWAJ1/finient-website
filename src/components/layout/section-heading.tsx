/**
 * Heading block for a page band: optional eyebrow (small caps led by a gold
 * rule), a serif display heading and an optional intro (TD-27).
 * Pick the heading level to keep the page outline correct (one h1 per page).
 * Colours inherit from the surrounding Section, so it works on light and navy.
 */
import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";
import { Reveal } from "@/components/ui/reveal";

const SIZES = {
  1: "text-[2.5rem] sm:text-6xl lg:text-[4.25rem]",
  2: "text-[2.125rem] sm:text-5xl lg:text-[3.25rem]",
  3: "font-display text-2xl font-normal sm:text-3xl",
} as const;

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  level = 2,
  className = "",
}: {
  /** Pass the same id to Section's `labelledBy`. */
  id?: string;
  eyebrow?: string;
  title: Copy;
  intro?: Copy;
  level?: 1 | 2 | 3;
  className?: string;
}) {
  const Heading = `h${level}` as const;

  // Headings reveal gently as they scroll into view (TD-30); visible without JavaScript.
  return (
    <Reveal className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className="eyebrow opacity-80">{eyebrow}</p> : null}
      <Heading id={id} className={`${eyebrow ? "mt-5" : ""} ${SIZES[level]}`}>
        <CopyText copy={title} />
      </Heading>
      {intro ? (
        <p className="mt-6 max-w-2xl text-lg leading-8 opacity-80">
          <CopyText copy={intro} />
        </p>
      ) : null}
    </Reveal>
  );
}
