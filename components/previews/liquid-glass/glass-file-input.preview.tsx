"use client";

import React from "react";
import { GlassFileInput as FileInput } from "../../liquid-glass/glass-file-input";

export function GlassFileInputPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <FileInput />
      </div>
    </div>
  );
}
