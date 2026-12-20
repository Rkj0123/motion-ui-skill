"use client";

import { PresenceDock } from "@/components/liquid-glass/glass-presence-dock";

export function PresenceDockDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <PresenceDock />
    </div>
  );
}
export { PresenceDockDemo as GlassPresenceDockPreview };
export default PresenceDockDemo;
