/**
 * Deep-linkable tabs (CAP-02, TD-21). Server component.
 *
 * useSearchParams sits inside a Suspense boundary, so the rest of the page
 * stays statically prerendered. The fallback is the complete static tab
 * markup (all panels, for search engines and no-JS visitors) followed by a
 * tiny inline script that applies ?<param>= before first paint. A direct link
 * to another tab therefore never flashes the default tab; once React loads,
 * TabsClient takes over with the same markup.
 */
import { Suspense, type ReactNode } from "react";
import { prePaintTabScript } from "@/lib/ui/tabs";
import { TabsClient } from "./tabs-client";
import { TabsView, type TabItem } from "./tabs-view";

export interface TabDefinition extends TabItem {
  readonly content: ReactNode;
}

export function Tabs({
  groupId,
  label,
  tabs,
  defaultId = tabs[0]?.id,
  param = "tab",
}: {
  /** Unique on the page; prefixes every tab and panel id. */
  groupId: string;
  label: string;
  tabs: readonly TabDefinition[];
  defaultId?: string;
  /** Query parameter name, e.g. ?tab=home-loans. */
  param?: string;
}) {
  if (tabs.length < 2) throw new RangeError("Tabs need at least two tabs.");
  if (!defaultId || !tabs.some((t) => t.id === defaultId)) throw new RangeError(`Unknown default tab: ${defaultId}`);

  const items: TabItem[] = tabs.map(({ id, label: tabLabel }) => ({ id, label: tabLabel }));
  const panels = tabs.map((t) => t.content);

  return (
    <Suspense
      fallback={
        <>
          <TabsView groupId={groupId} label={label} tabs={items} panels={panels} activeId={defaultId} />
          <script
            dangerouslySetInnerHTML={{
              __html: prePaintTabScript(groupId, param, items.map((t) => t.id)),
            }}
          />
        </>
      }
    >
      <TabsClient groupId={groupId} label={label} param={param} tabs={items} panels={panels} defaultId={defaultId} />
    </Suspense>
  );
}
