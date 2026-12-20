"use client";

import { FlightBoardingCard } from "@/components/liquid-glass/glass-flight-boarding";

export function GlassFlightBoardingCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <FlightBoardingCard className="min-w-0 max-w-full" />
    </div>
  );
}