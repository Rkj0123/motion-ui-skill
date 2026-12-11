"use client";

import React from "react";
import { ComparisonTable as ComparisonTable } from "../../liquid-glass/glass-comparison-table";

export function GlassComparisonTablePreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ComparisonTable />
      </div>
    </div>
  );
}
