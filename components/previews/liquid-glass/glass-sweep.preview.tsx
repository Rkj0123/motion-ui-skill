"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import {
  sweepFrom,
  sweepPage,
  type SweepFrom,
  type SweepLook,
} from "@/components/liquid-glass/glass-sweep";

const SETS: { name: string; colors: string[] | null }[] = [
  { name: "Kit", colors: null },
  { name: "Ocean", colors: ["#18c8ff", "#2f6bff", "#5b3dff", "#19e0c4"] },
  { name: "Green", colors: ["#0d4d1e", "#3fae2a", "#86d44a", "#e4f5dc"] },
  { name: "Sunset", colors: ["#ffc233", "#ff7a2f", "#ff3d6e", "#b45cff"] },
];

const COLS = 13;
const ROWS = 9;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassSweepPreview() {
  const [look, setLook] = useState<SweepLook>("wave");
  const [from, setFrom] = useState<SweepFrom>("center");
  const [colors, setColors] = useState<string[] | null>(SETS[1].colors);
  const [turned, setTurned] = useState(false);
  const turning = useRef(false);

  const play = (button: Element) => {
    if (turning.current) return;
    turning.current = true;
    const work = new Promise((done) => setTimeout(done, 250));
    const change = () => {
      turning.current = false;
      flushSync(() => setTurned((was) => !was));
    };
    if (!sweepPage({ ...sweepFrom(button, from), look, colors, work, change })) {
      work.then(change);
    }
  };

  return (
    <div className="relative isolate flex min-h-[260px] w-full min-w-0 max-w-xl flex-col items-center justify-center gap-4 px-3 py-4 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-clip"
      >
        <div className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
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

      <div className="flex flex-col items-center gap-2.5">
        <GlassTabs<SweepLook>
          aria-label="Sweep style"
          size="sm"
          value={look}
          onValueChange={setLook}
          options={[
            { value: "wave", label: "Wave" },
            { value: "band", label: "Band" },
          ]}
        />
        <GlassTabs<SweepFrom>
          aria-label="Sweep origin"
          size="sm"
          value={from}
          onValueChange={setFrom}
          options={[
            { value: "center", label: "Button" },
            { value: "top", label: "Top" },
            { value: "left", label: "Left" },
          ]}
        />
        <div role="group" aria-label="Colours" className="flex flex-wrap justify-center gap-1">
          {SETS.map((set) => {
            const on =
              set.colors === colors ||
              (set.colors !== null &&
                colors !== null &&
                set.colors.join() === colors.join());
            return (
              <button
                key={set.name}
                type="button"
                aria-pressed={on}
                onClick={() => setColors(set.colors)}
                className={`h-7 cursor-pointer rounded-full px-3 text-xs font-medium transition-colors ${
                  on
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    : "bg-black/[0.06] text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.08] dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {set.name}
              </button>
            );
          })}
        </div>
      </div>

      <GlassButton size="lg" onClick={(event) => play(event.currentTarget)}>
        {turned ? "Play it back" : "Play sweep"}
      </GlassButton>

      <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
        {turned ? "Page two" : "Page one"}
      </p>
    </div>
  );
}

export default GlassSweepPreview;
