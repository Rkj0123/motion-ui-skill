"use client";

import { useEffect, useState } from "react";
import { GlassButton } from "@/components/liquid-glass/glass-button";
import {
  createToaster,
  GlassToaster,
} from "@/components/liquid-glass/glass-toast";

const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

let uploads = 0;
const upload = () =>
  new Promise<void>((resolve, reject) =>
    setTimeout(
      ++uploads % 2 ? resolve : () => reject(new Error("Network error")),
      1400,
    ),
  );

export function GlassToasterPreview() {
  const [toast] = useState(() => createToaster());

  useEffect(() => () => void toast.dismiss(), [toast]);

  const send = () => {
    toast.promise(upload, {
      loading: "Uploading photos…",
      success: {
        title: "Photos uploaded",
        description: "12 photos added to Summer trip",
      },
      error: {
        title: "Upload failed",
        description: "Check your connection and try again.",
        action: { label: "Retry", onAction: send },
      },
    });
  };

  return (
    <div className="relative isolate flex min-h-[240px] w-full min-w-0 max-w-xl items-center justify-center px-3 py-4">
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

      <div className="flex w-full max-w-sm flex-wrap justify-center gap-2.5 rounded-2xl border border-black/10 bg-white/60 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-neutral-900/60">
        <GlassButton size="sm" onClick={() => toast.success("Changes saved")}>
          Success
        </GlassButton>
        <GlassButton
          size="sm"
          onClick={() =>
            toast.info("A new version is ready", {
              description: "Reload the page to use it.",
            })
          }
        >
          Info
        </GlassButton>
        <GlassButton
          size="sm"
          onClick={() => toast.warning("Storage is almost full")}
        >
          Warning
        </GlassButton>
        <GlassButton
          size="sm"
          onClick={() =>
            toast.error("Changes not saved", {
              description: "You are offline. Reconnect, then try again.",
            })
          }
        >
          Error
        </GlassButton>
        <GlassButton size="sm" onClick={send}>
          Promise
        </GlassButton>
      </div>

      <GlassToaster
        toaster={toast}
        title="Notifications"
        side="bottom"
        align="end"
      />
    </div>
  );
}

export default GlassToasterPreview;
