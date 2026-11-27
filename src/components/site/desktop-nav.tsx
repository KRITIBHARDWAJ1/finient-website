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

const ITEM = "inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-medium text-navy hover:bg-navy/5";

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
      <ul className="flex items-center gap-1">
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
        <ChevronDownIcon className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={`absolute top-full z-50 mt-2 rounded-2xl border border-navy/10 bg-white p-3 shadow-lg ${
          menu.layout === "mega" ? "left-0 w-[40rem]" : "left-0 w-64"
        }`}
      >
        <ul className={menu.layout === "mega" ? "grid grid-cols-2 gap-1" : "grid gap-0.5"}>
          {links.map((link) => (
            <li key={link.href}>
              <MenuLink link={link} onNavigate={onClose} />
            </li>
          ))}
        </ul>
        {menu.overview && isLive(menu.overview) ? (
          <div className="mt-2 border-t border-navy/10 pt-2">
            <MenuLink link={menu.overview} onNavigate={onClose} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function MenuLink({ link, onNavigate }: { link: NavLink; onNavigate: () => void }) {
  return (
    <SmartLink href={link.href} onClick={onNavigate} className="block rounded-xl px-3 py-2.5 hover:bg-cream">
      <span className="block text-sm font-semibold text-navy">{link.label}</span>
      {link.description ? <span className="mt-0.5 block text-sm text-navy/70">{link.description}</span> : null}
    </SmartLink>
  );
}
