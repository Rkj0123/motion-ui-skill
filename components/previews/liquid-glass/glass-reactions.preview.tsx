"use client";

import React from "react";
import { ThumbsUp, Heart } from "lucide-react";
import { Reactions as Reactions } from "../../liquid-glass/glass-reactions";

export function GlassReactionsPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <Reactions options={[{ id: "like", label: "Like", icon: ThumbsUp }, { id: "love", label: "Love", icon: Heart }]} />
      </div>
    </div>
  );
}

export default GlassReactionsPreview;
