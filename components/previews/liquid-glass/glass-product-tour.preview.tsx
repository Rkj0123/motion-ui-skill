"use client";

import React from "react";
import { ProductTourDemo as ProductTour } from "@/components/liquid-glass/glass-product-tour";

export function GlassProductTourPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ProductTour />
      </div>
    </div>
  );
}
