"use client";

import React from "react";
import { BookCallButton as BookCallButton } from "../../liquid-glass/glass-book-call-button";

export function GlassBookCallButtonPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <BookCallButton />
      </div>
    </div>
  );
}

export default GlassBookCallButtonPreview;
