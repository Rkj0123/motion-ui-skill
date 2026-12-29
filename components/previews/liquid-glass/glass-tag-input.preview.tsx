"use client";

import React from "react";
import { GlassTagInput as TagInput } from "../../liquid-glass/glass-tag-input";

export function GlassTagInputPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <TagInput label="Tags" defaultValue={["Design", "Motion"]} />
      </div>
    </div>
  );
}
