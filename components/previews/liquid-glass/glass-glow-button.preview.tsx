"use client";

import { GlowButton } from "../../liquid-glass/glass-glow-button";
import { ArrowRight, Sparkles } from "lucide-react";

export function GlassGlowButtonPreview() {
  return (
    <div className="flex items-center gap-4 p-8">
      <GlowButton onClick={() => console.log("Clicked")}>
        <Sparkles className="size-4 text-purple-400" />
        <span>Deploy Autonomous Agent</span>
        <ArrowRight className="size-4" />
      </GlowButton>
    </div>
  );
}
export default GlassGlowButtonPreview;
