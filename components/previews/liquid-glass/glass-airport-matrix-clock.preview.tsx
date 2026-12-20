"use client";

import React from "react";
import { AirportMatrixClock as AirportMatrixClock } from "@/components/liquid-glass/glass-airport-matrix-clock";

export function GlassAirportMatrixClockPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <AirportMatrixClock />
      </div>
    </div>
  );
}
