"use client";

import React from "react";
import { HookSidebar as HookSidebar } from "@/components/liquid-glass/glass-hook-sidebar";

export function HookSidebarPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <HookSidebar items={["Overview", "Components", "Settings"]} />
      </div>
    </div>
  );
}

export { HookSidebarPreview as GlassHookSidebarPreview };
export default HookSidebarPreview;
