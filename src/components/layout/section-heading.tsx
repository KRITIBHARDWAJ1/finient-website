/**
 * Heading block for a page band: optional eyebrow, heading and intro.
 * Pick the heading level to keep the page outline correct (one h1 per page).
 * Colours inherit from the surrounding Section, so it works on light and navy.
 */
import type { Copy } from "@/content/types/common";
import { CopyText } from "@/components/content/pending";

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
  const size = level === 1 ? "text-3xl sm:text-5xl" : level === 2 ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl";

  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-wider opacity-75">{eyebrow}</p> : null}
      <Heading id={id} className={`${eyebrow ? "mt-3" : ""} ${size}`}>
        <CopyText copy={title} />
      </Heading>
      {intro ? (
        <p className="mt-4 text-base leading-7 opacity-85 sm:text-lg sm:leading-8">
          <CopyText copy={intro} />
        </p>
      ) : null}
    </div>
  );
}
