"use client";

import { Flame, Headphones, Smartphone, Watch } from "lucide-react";
import { GlassCard } from "@/components/liquid-glass/glass-card";

const wallpaper =
  "linear-gradient(155deg, #0a84ff 0 24%, #5e5ce6 24% 46%, #bf5af2 46% 66%, #ff375f 66% 84%, #ff9f0a 84%)";

function Ring({ value, colour }: { value: number; colour: string }) {
  const hole =
    "radial-gradient(farthest-side, transparent calc(100% - 9px), #000 calc(100% - 8px))";
  return (
    <span
      role="img"
      aria-label={`${Math.round(value * 100)}%`}
      className="block aspect-square rounded-full"
      style={{
        background: `conic-gradient(${colour} ${value * 100}%, color-mix(in srgb, ${colour} 22%, transparent) 0)`,
        maskImage: hole,
        WebkitMaskImage: hole,
      }}
    />
  );
}

const move = { done: 420, goal: 600 };
const devices = [
  { name: "Phone", level: 82, Icon: Smartphone },
  { name: "Earbuds", level: 64, Icon: Headphones },
  { name: "Watch", level: 18, Icon: Watch },
];
const track = {
  title: "Slow Liquid",
  artist: "Glasswork",
  played: 0.38,
  elapsed: "1:12",
  left: "-2:04",
};

export function GlassCardPreview() {
  return (
    <div className="flex w-full min-w-0 justify-center px-3 py-3">
      <div
        className="relative flex w-full min-w-0 max-w-2xl justify-center overflow-clip rounded-3xl px-3 py-4 sm:px-4 sm:py-4"
        style={{ background: wallpaper }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute -top-10 left-[8%] size-36 rounded-full bg-[#ffd60a]" />
          <span className="absolute top-[38%] right-[6%] size-48 rounded-full bg-[#30d158]" />
          <span className="absolute -bottom-16 left-[22%] size-40 rounded-full bg-white" />
        </div>

        <div className="relative grid w-full max-w-[264px] grid-cols-2 gap-2.5 sm:max-w-[292px] sm:gap-3">
          <GlassCard className="flex aspect-square flex-col justify-between p-2.5 sm:p-3">
            <span className="relative w-10 sm:w-12">
              <Ring value={move.done / move.goal} colour="#ff375f" />
              <Flame className="absolute inset-0 m-auto size-3.5 fill-current text-[#ff375f] sm:size-4" />
            </span>
            <div>
              <p className="text-[16px] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[20px]">
                {move.done}
                <span className="opacity-50">/{move.goal}</span>
              </p>
              <p className="mt-1 text-[9.5px] font-semibold tracking-wide whitespace-nowrap text-[#ff375f] uppercase sm:text-[10.5px]">
                Move · kcal
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex aspect-square flex-col justify-between p-2.5 sm:p-3">
            {devices.map(({ name, level, Icon }) => (
              <div key={name}>
                <p className="flex items-center gap-1 text-[10.5px] leading-none font-semibold sm:text-[11px]">
                  <Icon className="size-3 shrink-0" />
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  <span className="tabular-nums opacity-60">{level}%</span>
                </p>
                <span className="mt-1 block h-1 overflow-hidden rounded-full bg-current/15">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${level}%`,
                      background: level > 20 ? "#30d158" : "#ff375f",
                    }}
                  />
                </span>
              </div>
            ))}
          </GlassCard>

          <GlassCard className="col-span-2 flex items-center gap-3 p-3 sm:gap-3.5 sm:p-3.5">
            <span
              aria-hidden
              className="size-14 shrink-0 rounded-xl sm:size-16 sm:rounded-2xl"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, #ffd60a 0 22%, transparent 23%), linear-gradient(135deg, #ff375f, #5e5ce6)",
              }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold tracking-wide uppercase opacity-60">
                Now playing
              </p>
              <p className="mt-0.5 truncate text-[14px] leading-tight font-semibold tracking-[-0.01em]">
                {track.title}
              </p>
              <p className="truncate text-[12px] font-medium opacity-60">
                {track.artist}
              </p>
              <span className="mt-2 block h-1 overflow-hidden rounded-full bg-current/15">
                <span
                  className="block h-full rounded-full bg-current"
                  style={{ width: `${track.played * 100}%` }}
                />
              </span>
              <p className="mt-1 flex justify-between text-[10.5px] font-medium tabular-nums opacity-60">
                <span>{track.elapsed}</span>
                <span>{track.left}</span>
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

export default GlassCardPreview;
