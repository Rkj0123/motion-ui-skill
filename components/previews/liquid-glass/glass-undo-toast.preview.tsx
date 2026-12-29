"use client";

import React from "react";
import { GlassUndoToast } from "../../liquid-glass/glass-undo-toast";

export function GlassUndoToastPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassUndoToast />
      </div>
    </div>
  );
}

export default GlassUndoToastPreview;
