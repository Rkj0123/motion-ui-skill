"use client";

import { GlassBrowser as BrowserMockupCard } from "@/components/liquid-glass/glass-browser";

export function GlassBrowserPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <BrowserMockupCard />
    </div>
  );
}

export default GlassBrowserPreview;
