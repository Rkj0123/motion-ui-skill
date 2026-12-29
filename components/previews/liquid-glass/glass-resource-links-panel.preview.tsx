"use client";

import { ResourceLinksPanel } from "../../liquid-glass/glass-resource-links-panel";

export function GlassResourceLinksPanelPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <ResourceLinksPanel className="min-w-0 max-w-full" />
    </div>
  );
}