"use client";

import React from "react";
import { GlassMorphSelect as MorphSelect } from "../../liquid-glass/glass-morph-select";

export function GlassMorphSelectPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <MorphSelect label="Framework" items={[{ value: "react", label: "React" }, { value: "next", label: "Next.js" }]} />
      </div>
    </div>
  );
}
