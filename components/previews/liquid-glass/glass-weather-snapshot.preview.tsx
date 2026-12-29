"use client";

import { WeatherSnapshotCard } from "@/components/liquid-glass/glass-weather-snapshot";

export function GlassWeatherSnapshotCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <WeatherSnapshotCard className="min-w-0 max-w-full" />
    </div>
  );
}