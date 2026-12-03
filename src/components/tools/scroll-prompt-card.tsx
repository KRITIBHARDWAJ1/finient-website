"use client";

/**
 * A small card suggesting one free tool, shown once the visitor is halfway
 * down the page. It is not a dialog: it never takes focus, never covers the
 * enquiry form or the footer (it steps aside while either is on screen), and
 * Esc or the close button puts it away for the rest of the visit.
 * On phones it is a compact pill sitting just above the sticky action bar.
 */
import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { isPromptDismissed, rememberPromptDismissed, scrollProgress, shouldShowPrompt } from "@/lib/ui/tool-prompt";
import { buttonClasses } from "@/components/ui/button";
import { ArrowRightIcon, CloseIcon } from "@/components/ui/icons";

/** Areas the card must never sit over. */
const AVOID = "footer, form, [data-prompt-avoid]";

function sessionStore(): Storage | undefined {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
}

export function ScrollPromptCard({ label, href, figure, caption, visual }: { label: string; href: string; figure: string; caption: string; visual: ReactNode }) {
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed || isPromptDismissed(sessionStore())) return;
    let frame = 0;
    // Measured each frame rather than observed once, because forms can render late or remount.
    const measure = () => {
      frame = 0;
      const overForbidden = [...document.querySelectorAll(AVOID)].some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight && r.height > 0;
      });
      const progress = scrollProgress(window.scrollY, window.innerHeight, document.documentElement.scrollHeight);
      setShown(shouldShowPrompt({ progress, dismissed: false, overForbidden }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [dismissed]);

  const dismiss = useCallback(() => {
    rememberPromptDismissed(sessionStore());
    setDismissed(true);
    setShown(false);
  }, []);

  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shown, dismiss]);

  const close = (
    <button
      type="button"
      onClick={dismiss}
      aria-label={`Close the ${label} suggestion`}
      className="grid size-12 shrink-0 place-items-center rounded-full text-current transition-colors hover:bg-navy/10"
    >
      <CloseIcon className="size-5" />
    </button>
  );

  return (
    // The live region is always present, so the card is announced when it appears.
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex justify-center px-4 xl:bottom-6 xl:justify-end xl:px-6">
      {shown && !dismissed ? (
        <aside aria-label="Free tool suggestion" className="tool-prompt pointer-events-auto w-full max-w-md xl:w-[23rem]">
          {/* Phones and tablets: a compact pill. */}
          <div className="flex items-center gap-1 rounded-full bg-navy py-1 pl-5 pr-1 text-white shadow-[0_12px_32px_-12px_rgb(19_33_44/0.6)] xl:hidden">
            <Link href={href} className="flex min-h-12 min-w-0 flex-1 items-center gap-2 text-[0.9375rem] font-semibold">
              <span className="truncate">Try it free: {label}</span>
              <ArrowRightIcon className="size-4 shrink-0 text-gold" />
            </Link>
            {close}
          </div>
          {/* Desktop: the card. */}
          <div className="hidden rounded-[1.5rem] border border-navy/10 bg-white p-6 pr-3 text-navy shadow-[0_24px_48px_-20px_rgb(19_33_44/0.45)] xl:block">
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-[0.9375rem] text-graphite">Free, in your browser, nothing stored.</p>
                <p className="mt-1 text-xl font-bold leading-tight tracking-[-0.015em] [font-stretch:110%]">{label}</p>
              </div>
              {close}
            </div>
            <div aria-hidden="true" className="mr-3 mt-4 rounded-2xl bg-cream p-4">
              <p className="text-2xl font-bold leading-none tracking-[-0.02em] tabular-nums [font-stretch:110%]">{figure}</p>
              <p className="mt-1.5 text-[0.9375rem] leading-6 text-graphite">{caption}</p>
              <div className="tool-prompt-visual mt-3">{visual}</div>
            </div>
            <Link href={href} className={buttonClasses("secondary", "light", "mt-5 min-h-12 px-6")}>
              Try it free
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
