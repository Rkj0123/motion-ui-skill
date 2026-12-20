"use client";

import React from "react";
import { GlassMentionInput as MentionInput } from "../../liquid-glass/glass-mention-input";

export function GlassMentionInputPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <MentionInput />
      </div>
    </div>
  );
}
