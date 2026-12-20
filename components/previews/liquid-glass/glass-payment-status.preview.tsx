"use client";

import React from "react";
import { GlassPaymentStatus } from "../../liquid-glass/glass-payment-status";

export function GlassPaymentStatusPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassPaymentStatus />
      </div>
    </div>
  );
}

export default GlassPaymentStatusPreview;
