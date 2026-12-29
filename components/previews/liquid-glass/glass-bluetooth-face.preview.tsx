"use client";

import { BluetoothFaceWidget } from "@/components/liquid-glass/glass-bluetooth-face";

export function GlassBluetoothFaceWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <BluetoothFaceWidget />
    </div>
  );
}