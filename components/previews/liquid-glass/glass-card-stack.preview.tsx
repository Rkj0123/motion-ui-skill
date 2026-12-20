"use client";

import React from "react";
import { CardStack as CardStack } from "@/components/liquid-glass/glass-card-stack";

export function GlassCardStackPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <CardStack
          items={["Design", "Build", "Ship"]}
          getKey={item => item}
          getLabel={item => item}
          renderCard={item => <div className="rounded-xl border bg-background p-8">{item}</div>}
        />
      </div>
    </div>
  );
}
