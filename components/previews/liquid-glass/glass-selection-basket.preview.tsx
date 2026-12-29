"use client";

import React from "react";
import { GlassSelectionBasket } from "../../liquid-glass/glass-selection-basket";

export function GlassSelectionBasketPreview() {
  return (
    <div className="relative flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassSelectionBasket selectedCount={3} mode="contained" />
      </div>
    </div>
  );
}

export default GlassSelectionBasketPreview;
