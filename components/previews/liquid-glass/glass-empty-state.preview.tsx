"use client";

import React from "react";
import { GlassEmptyState } from "../../liquid-glass/glass-empty-state";

export function GlassEmptyStatePreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassEmptyState title="No projects yet" description="Create a project to get started." />
      </div>
    </div>
  );
}

export default GlassEmptyStatePreview;
