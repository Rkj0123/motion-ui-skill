"use client";

import React from "react";
import { InteractiveAreaChart as InteractiveAreaChart } from "../../liquid-glass/glass-interactive-area-chart";

export function GlassInteractiveAreaChartPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <InteractiveAreaChart />
      </div>
    </div>
  );
}
