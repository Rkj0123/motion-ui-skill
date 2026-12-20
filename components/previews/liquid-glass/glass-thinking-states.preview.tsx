"use client";

import { ThinkingStates } from "@/components/liquid-glass/glass-thinking-states";

export function GlassThinkingStatesPreview() {
  return (
    <div className="flex items-center justify-center p-8">
      <ThinkingStates autoCycle={true} />
    </div>
  );
}