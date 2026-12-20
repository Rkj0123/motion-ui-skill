"use client";

import { GlassBadge } from "@/components/liquid-glass/glass-badge";

const apps = [
  {
    name: "Notes",
    tile: "bg-[#ffd60a]",
    badge: "bg-neutral-900 text-white",
    dot: "#ffd60a",
    label: "Beta",
  },
  {
    name: "Radio",
    tile: "bg-[#ff375f]",
    badge: "bg-white text-neutral-900",
    dot: "#ff375f",
    label: "Live",
  },
  {
    name: "Studio",
    tile: "bg-[#0a84ff]",
    badge: "bg-amber-400 text-neutral-900",
    dot: "#ffffff",
    label: "Pro",
  },
];

export function GlassBadgePreview() {
  return (
    <div className="flex min-h-[220px] w-full min-w-0 max-w-xl items-center justify-center gap-4 px-4 py-6 sm:gap-7 sm:px-5">
      {apps.map((app) => (
        <div key={app.name} className="flex flex-col items-center gap-2.5">
          <div className={`relative size-[72px] rounded-[20px] sm:size-[88px] sm:rounded-[24px] ${app.tile}`}>
            <GlassBadge
              className={`absolute -top-2 -right-2.5 ${app.badge}`}
              dotColor={app.dot}
            >
              {app.label}
            </GlassBadge>
          </div>
          <p className="text-sm font-medium text-neutral-900 dark:text-white">
            {app.name}
          </p>
        </div>
      ))}
    </div>
  );
}

export default GlassBadgePreview;
