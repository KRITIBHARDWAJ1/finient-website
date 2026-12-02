"use client";

/**
 * Desktop navigation (NAV-03). Menus open on click or keyboard; Escape closes
 * and returns focus to the trigger; clicking outside or tabbing away closes.
 * Only items in live phases are linked (navigation.ts).
 */
import { SmartLink } from "@/components/ui/smart-link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { HEADER_NAV, isLive, type HeaderItem, type NavLink } from "@/content/navigation";
import { ChevronDownIcon } from "@/components/ui/icons";

type Menu = Extract<HeaderItem, { kind: "menu" }>;

// A gold underline draws in under the label on hover, focus and while a menu is open (TD-27).
const ITEM =
  "relative inline-flex min-h-11 items-center gap-1.5 px-3.5 text-[0.9375rem] font-medium text-navy/85 transition-colors hover:text-navy aria-expanded:text-navy " +
  "after:absolute after:inset-x-3.5 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 aria-expanded:after:scale-x-100";

export function DesktopNav() {
  const [openId, setOpenId] = useState<Menu["id"] | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openId]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center">
        {HEADER_NAV.filter((item) => item.kind === "menu" || isLive(item)).map((item) =>
          item.kind === "link" ? (
            <li key={item.href}>
              <SmartLink href={item.href} className={ITEM}>
                {item.label}
              </SmartLink>
            </li>
          ) : (
            <li key={item.id}>
              <DropdownMenu
                menu={item}
                open={openId === item.id}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
                onClose={() => setOpenId(null)}
              />
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

function DropdownMenu({
  menu,
  open,
  onToggle,
  onClose,
}: {
  menu: Menu;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = `menu-${menu.id}`;
  const links = menu.items.filter(isLive);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      onClose();
      buttonRef.current?.focus();
    }
  };

  return (
    <div
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) onClose();
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className={ITEM}
      >
        {menu.label}
        <ChevronDownIcon className={`size-3.5 opacity-60 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Panel: hairline border, gold top rule, soft shadow; mega menu in two columns with one line each. */}
      <div
        id={panelId}
        hidden={!open}
        className={`absolute top-full z-50 mt-3 border border-navy/10 border-t-2 border-t-gold bg-white shadow-[0_28px_60px_-30px_rgba(13,24,32,0.45)] ${
          menu.layout === "mega" ? "-left-4 w-[44rem] p-7" : "-left-2 w-72 p-4"
        }`}
      >
        {menu.layout === "mega" ? <p className="eyebrow mb-4 text-navy/60">{menu.label}</p> : null}
        <ul className={menu.layout === "mega" ? "grid grid-cols-2 gap-x-8" : "grid"}>
          {links.map((link) => (
            <li key={link.href} className={menu.layout === "mega" ? "border-t border-navy/10" : ""}>
              <MenuLink link={link} onNavigate={onClose} rich={menu.layout === "mega"} />
            </li>
          ))}
        </ul>
        {menu.overview && isLive(menu.overview) ? (
          <div className="mt-3 border-t border-navy/10 pt-3">
            <MenuLink link={menu.overview} onNavigate={onClose} rich={false} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function MenuLink({ link, onNavigate, rich }: { link: NavLink; onNavigate: () => void; rich: boolean }) {
  return (
    <SmartLink
      href={link.href}
      onClick={onNavigate}
      className={`group/menu block transition-colors ${rich ? "py-4" : "rounded-xs px-3 py-2.5 hover:bg-cream"}`}
    >
      <span className="block text-[0.9375rem] font-semibold text-navy decoration-gold decoration-1 underline-offset-[5px] group-hover/menu:underline">
        {link.label}
      </span>
      {link.description ? <span className="mt-1 block text-sm leading-6 text-navy/65">{link.description}</span> : null}
    </SmartLink>
  );
}
