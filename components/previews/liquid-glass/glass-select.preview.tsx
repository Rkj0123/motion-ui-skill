"use client";

import { useState } from "react";
import { GlassSelect } from "@/components/liquid-glass/glass-select";

const options = [
  { value: "standard", label: "Standard" },
  { value: "express", label: "Express" },
  { value: "same-day", label: "Same day" },
  { value: "pickup", label: "Pickup (closed today)", disabled: true },
];

const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassSelectPreview() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <div className="relative isolate flex min-h-[280px] w-full min-w-0 max-w-xl items-start justify-center px-3 pt-6 pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-clip"
      >
        <div className="absolute top-[calc(50%+14px)] left-1/2 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span
              key={i}
              className="relative size-10"
              style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-black/15 dark:bg-white/15" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/15 dark:bg-white/15" />
            </span>
          ))}
        </div>
      </div>

      <GlassSelect
        label="Delivery"
        placeholder="Choose a speed"
        options={options}
        value={value}
        onValueChange={setValue}
        className="w-full max-w-64"
      />
    </div>
  );
}

export default GlassSelectPreview;
