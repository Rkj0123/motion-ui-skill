"use client";

import { ThermalReceiptCard } from "@/components/liquid-glass/glass-thermal-receipt";

export function GlassThermalReceiptCardPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <ThermalReceiptCard />
    </div>
  );
}