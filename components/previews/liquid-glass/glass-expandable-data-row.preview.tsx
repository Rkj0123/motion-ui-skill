"use client";

import React from "react";
import { ExpandableDataRow as ExpandableDataRow } from "../../liquid-glass/glass-expandable-data-row";

export function GlassExpandableDataRowPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ExpandableDataRow />
      </div>
    </div>
  );
}
