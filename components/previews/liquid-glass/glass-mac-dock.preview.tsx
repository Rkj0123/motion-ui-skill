"use client";

import { MacDock } from "@/components/liquid-glass/glass-mac-dock";

export function MacDockDemo() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <MacDock className="min-w-0 max-w-full" />
    </div>
  );
}
export { MacDockDemo as GlassMacDockPreview };
export default MacDockDemo;
