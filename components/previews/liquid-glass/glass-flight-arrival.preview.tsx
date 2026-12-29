"use client";

import { FlightArrivalWidget } from "@/components/liquid-glass/glass-flight-arrival";

export function GlassFlightArrivalWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <FlightArrivalWidget />
    </div>
  );
}