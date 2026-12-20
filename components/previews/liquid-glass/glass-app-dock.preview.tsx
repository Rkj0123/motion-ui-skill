"use client";

import { AppDock } from "@/components/liquid-glass/glass-app-dock";

export function AppDockDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <AppDock />
    </div>
  );
}
export { AppDockDemo as GlassAppDockPreview };
export default AppDockDemo;
