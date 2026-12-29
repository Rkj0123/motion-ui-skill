"use client";

import { AlarmClock } from "lucide-react";
import { useEffect, useState } from "react";
import { GlassSlideToConfirm } from "@/components/liquid-glass/glass-slide-to-confirm";

const clock = () =>
  new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

export function GlassSlideToConfirmPreview() {
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(clock());
    const id = setInterval(() => setTime(clock()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="@container w-full min-w-0 max-w-2xl px-4 py-4">
      <div className="flex flex-col items-center gap-4 @lg:flex-row @lg:justify-between @lg:gap-6">
        <div className="flex flex-col items-center @lg:items-start">
          <p className="flex items-center gap-2 text-base text-neutral-600 dark:text-neutral-400">
            <AlarmClock className="size-4" />
            <span>
              <span className="font-light">Time to</span>{" "}
              <span className="font-semibold text-neutral-900 dark:text-white">
                wake up
              </span>
            </span>
          </p>
          <p
            className={`mt-1 text-5xl font-semibold tracking-tight text-neutral-900 tabular-nums sm:text-6xl dark:text-white ${time ? "" : "invisible"}`}
          >
            {time || "00:00"}
          </p>
        </div>

        <div className="flex w-full max-w-72 flex-col gap-3">
          <button
            type="button"
            className="h-14 w-full cursor-pointer rounded-full bg-orange-500 text-lg font-semibold text-white transition-transform duration-150 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 motion-safe:active:scale-[0.97] @lg:h-20"
          >
            Snooze
          </button>
          <GlassSlideToConfirm
            size="lg"
            fill={false}
            mirror
            icon={<span className="size-5 rounded-sm bg-current" />}
            fillClassName="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            successLabel="Stopped"
            resetAfter={2600}
            onConfirm={() => {}}
          >
            Slide to stop
          </GlassSlideToConfirm>
        </div>
      </div>
    </div>
  );
}

export default GlassSlideToConfirmPreview;
