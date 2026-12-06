"use client";

import { Link2 } from "lucide-react";
import { useState } from "react";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";

const photos = [
  "#0a84ff",
  "#ff6b3d",
  "#ffd60a",
  "#30d158",
  "#bf5af2",
  "#ff375f",
  "#64d2ff",
  "#ff9f0a",
];

export function GlassDialogPreview() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex w-full min-w-0 justify-center px-3 py-3">
      <div className="relative isolate flex h-72 w-full min-w-0 max-w-xl items-end justify-center overflow-clip rounded-[24px] border border-black/10 bg-white pb-5 text-neutral-900 sm:h-[300px] sm:rounded-[28px] dark:border-white/10 dark:bg-neutral-900 dark:text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 flex flex-col p-4">
          <div className="flex items-baseline justify-between px-1 pb-3">
            <span className="text-base font-semibold tracking-tight">Lisbon, May</span>
            <span className="text-xs opacity-60">8 photos</span>
          </div>
          <div className="grid flex-1 grid-cols-4 gap-2.5">
            {photos.map((colour) => (
              <span
                key={colour}
                className="rounded-xl"
                style={{ background: colour }}
              />
            ))}
          </div>
        </div>

        <GlassDialog modal="trap-focus">
          <GlassDialogTrigger
            size="lg"
            icon={<Link2 />}
            iconPosition="start"
          >
            {copied ? "Link copied" : "Share album"}
          </GlassDialogTrigger>
          <GlassDialogContent inline>
            <GlassDialogTitle>Share this album</GlassDialogTitle>
            <GlassDialogDescription>
              Anyone with the link can see all 8 photos. You can turn it off at any time.
            </GlassDialogDescription>
            <GlassDialogFooter>
              <GlassDialogClose>Not now</GlassDialogClose>
              <GlassDialogClose variant="solid" onClick={() => setCopied(true)}>
                Copy link
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        </GlassDialog>
      </div>
    </div>
  );
}

export default GlassDialogPreview;
