"use client";

/**
 * Mobile menu (NAV-04): a toggle button and a panel under the header with
 * every live link, grouped as in the desktop header. Escape or choosing a
 * link closes it.
 */
import { SmartLink } from "@/components/ui/smart-link";
import { useEffect, useState } from "react";
import { HEADER_NAV, isLive, type NavLink } from "@/content/navigation";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="inline-flex size-11 items-center justify-center rounded-xs text-navy hover:bg-navy/5"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        // Bottom padding clears the sticky mobile action bar so the last links stay reachable.
        // A full-width sheet under the header: grouped links with eyebrow labels (TD-27).
        className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-navy/10 bg-white px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-4 shadow-[0_30px_60px_-30px_rgba(13,24,32,0.4)] sm:px-6"
      >
        <ul className="divide-y divide-navy/10">
          {HEADER_NAV.map((item) =>
            item.kind === "link" ? (
              isLive(item) ? (
                <li key={item.href} className="py-2">
                  <MobileLink link={item} onNavigate={close} strong />
                </li>
              ) : null
            ) : (
              <li key={item.id} className="py-4">
                <p className="eyebrow px-1 pb-2 text-navy/60">{item.label}</p>
                <ul>
                  {[...item.items, ...(item.overview ? [item.overview] : [])].filter(isLive).map((link) => (
                    <li key={link.href}>
                      <MobileLink link={link} onNavigate={close} />
                    </li>
                  ))}
                </ul>
              </li>
            ),
          )}
        </ul>
      </nav>
    </div>
  );
}

function MobileLink({ link, onNavigate, strong = false }: { link: NavLink; onNavigate: () => void; strong?: boolean }) {
  return (
    <SmartLink
      href={link.href}
      onClick={onNavigate}
      className={`flex min-h-12 items-center px-1 text-navy hover:text-navy/70 ${strong ? "text-lg font-semibold" : "text-[1.0625rem]"}`}
    >
      {link.label}
    </SmartLink>
  );
}
