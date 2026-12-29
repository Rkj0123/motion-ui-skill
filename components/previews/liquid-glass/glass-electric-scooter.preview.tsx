"use client";

import { ElectricScooterWidget } from "@/components/liquid-glass/glass-electric-scooter";

export function GlassElectricScooterWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <ElectricScooterWidget className="min-w-0 max-w-full" />
    </div>
  );
}