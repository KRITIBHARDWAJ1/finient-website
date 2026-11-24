/**
 * Tab markup shared by the server-rendered fallback and the interactive
 * client version (TD-21). No "use client": it renders as plain HTML on the
 * server, and as part of the client bundle when TabsClient uses it.
 * WAI-ARIA tabs pattern: tablist, tabs with aria-selected/aria-controls and a
 * roving tabindex, panels labelled by their tab.
 */
import type { KeyboardEvent, ReactNode } from "react";
import { tabDomIds } from "@/lib/ui/tabs";

export interface TabItem {
  readonly id: string;
  readonly label: string;
}

export function TabsView({
  groupId,
  label,
  tabs,
  panels,
  activeId,
  onSelect,
  onKeyDown,
}: {
  groupId: string;
  /** Accessible name for the tab list. */
  label: string;
  tabs: readonly TabItem[];
  panels: readonly ReactNode[];
  activeId: string;
  onSelect?: (id: string) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
}) {
  return (
    <div id={groupId}>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        // Wraps onto more lines instead of scrolling sideways, so every tab stays visible (GEN-07).
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const ids = tabDomIds(groupId, tab.id);
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              id={ids.tab}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={ids.panel}
              tabIndex={selected ? 0 : -1}
              onClick={onSelect ? () => onSelect(tab.id) : undefined}
              className="min-h-11 shrink-0 rounded-full border border-navy/20 px-4 text-sm font-semibold text-navy hover:border-navy aria-selected:border-navy aria-selected:bg-navy aria-selected:text-white"
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab, i) => {
        const ids = tabDomIds(groupId, tab.id);
        return (
          <div
            key={tab.id}
            id={ids.panel}
            role="tabpanel"
            aria-labelledby={ids.tab}
            tabIndex={0}
            hidden={tab.id !== activeId}
            className="mt-6 rounded-sm"
          >
            {panels[i]}
          </div>
        );
      })}
    </div>
  );
}
