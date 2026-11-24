"use client";

/**
 * Interactive tabs (CAP-02, TD-21). The URL is the source of truth: the active
 * tab comes from useSearchParams, and choosing a tab updates ?<param>= with
 * history.replaceState, which Next.js keeps in sync with useSearchParams.
 * The default tab removes the param, so default URLs stay clean.
 * Arrow keys move and select (automatic activation); Home/End jump.
 */
import { useSearchParams } from "next/navigation";
import type { KeyboardEvent, ReactNode } from "react";
import { nextTabIndex, resolveActiveTab, tabDomIds } from "@/lib/ui/tabs";
import { TabsView, type TabItem } from "./tabs-view";

export function TabsClient({
  groupId,
  label,
  param,
  tabs,
  panels,
  defaultId,
}: {
  groupId: string;
  label: string;
  param: string;
  tabs: readonly TabItem[];
  panels: readonly ReactNode[];
  defaultId: string;
}) {
  const searchParams = useSearchParams();
  const ids = tabs.map((t) => t.id);
  const activeId = resolveActiveTab(searchParams.get(param), ids, defaultId);

  const select = (id: string) => {
    const next = new URLSearchParams(searchParams.toString());
    if (id === defaultId) next.delete(param);
    else next.set(param, id);
    const query = next.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = nextTabIndex(ids.indexOf(activeId), event.key, ids.length);
    if (index === null) return;
    event.preventDefault();
    select(ids[index]);
    document.getElementById(tabDomIds(groupId, ids[index]).tab)?.focus();
  };

  return (
    <TabsView
      groupId={groupId}
      label={label}
      tabs={tabs}
      panels={panels}
      activeId={activeId}
      onSelect={select}
      onKeyDown={onKeyDown}
    />
  );
}
