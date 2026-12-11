"use client";

import React from "react";
import { GlassLockInput as LockInput } from "../../liquid-glass/glass-lock-input";

export function GlassLockInputPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <LockInput />
      </div>
    </div>
  );
}
