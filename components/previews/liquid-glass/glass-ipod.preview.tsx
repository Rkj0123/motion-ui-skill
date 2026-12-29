"use client";

import { GlassIpod as IpodMockupCard } from "@/components/liquid-glass/glass-ipod";

export function GlassIpodPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <IpodMockupCard />
    </div>
  );
}

export default GlassIpodPreview;
