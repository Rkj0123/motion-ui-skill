"use client";

import React from "react";
import { ActionButton as ActionButton } from "../../liquid-glass/glass-action-button-variant";

export function GlassActionButtonVariantPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ActionButton label="Save changes" onAction={() => new Promise(resolve => setTimeout(resolve, 600))} />
      </div>
    </div>
  );
}

export default GlassActionButtonVariantPreview;
