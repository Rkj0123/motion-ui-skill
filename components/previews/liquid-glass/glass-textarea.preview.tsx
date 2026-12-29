"use client";

import React from "react";
import { GlassTextarea as Textarea } from "../../liquid-glass/glass-textarea";

export function GlassTextareaPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <Textarea label="Project description" />
      </div>
    </div>
  );
}
