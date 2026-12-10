"use client";

import { AlertTriangle, Check, Circle, Info, LoaderCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import type { AnimatedBadgeProps, AnimatedBadgeStatus } from "../motion/animated-badge";
import { cn } from "../../lib/utils";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { SPRING_SWAP } from "../../lib/ease";
import { GlassLayer, type GlassOptics } from "./glass-layer";

export type GlassAnimatedBadgeProps = AnimatedBadgeProps;

const states = {
  neutral: { Icon: Circle, pigment: "#344351", glint: "#d9edff" },
  info:    { Icon: Info, pigment: "#034c84", glint: "#71e6ff" },
  loading: { Icon: LoaderCircle, pigment: "#503395", glint: "#d5acff" },
  success: { Icon: Check, pigment: "#006045", glint: "#8bffd2" },
  warning: { Icon: AlertTriangle, pigment: "#794208", glint: "#ffe093" },
  danger:  { Icon: X, pigment: "#952240", glint: "#ffafbe" },
} satisfies Record<AnimatedBadgeStatus, { Icon: typeof Check; pigment: string; glint: string }>;

const optics: GlassOptics = {
  bendMode: "bezel", bendDepth: 0.82, refraction: 1.42, zoom: 1.08,
  dispersion: 0.2, rimShine: 0.83, saturation: 1.3, frostMix: 0.35,
  borderColor: "#ffffff", borderWidth: 0.7, borderAlpha: 0.32,
  dark: { tint: 0.77 }, shadow: 0.32, cursorLight: false,
};

function Roll({ identity, children, reduced }: { identity: string | number; children: ReactNode; reduced: boolean }) {
  return (
    <span className="relative inline-flex min-w-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.span key={identity} className="inline-flex min-w-0 items-center"
          initial={reduced ? false : { y: "48%", opacity: 0.4 }}
          animate={{ y: 0, opacity: 1 }} transition={reduced ? { duration: 0 } : SPRING_SWAP}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function GlassAnimatedBadge({
  status = "neutral", size = "md", children, icon, showIcon = true,
  pulse = status === "loading", contentKey, className, style, ...rest
}: GlassAnimatedBadgeProps) {
  const reduced = useMotionPreference();
  const { Icon, pigment, glint } = states[status];
  const key = contentKey ?? (typeof children === "string" || typeof children === "number" ? children : status);
  const small = size === "sm";
  // The renderer samples --glass-tint on the host; the first-paint CSS reads the same pigment.
  const material = { "--glass-tint": pigment, "--glass-glint": glint } as CSSProperties;
  return (
    <motion.span {...rest} data-glass-host="" style={{ ...material, ...style }}
      className={cn("relative isolate inline-flex max-w-full items-center rounded-full border border-white/40 bg-[color-mix(in_srgb,var(--glass-tint)_77%,transparent)] font-semibold tracking-[-.012em] text-white shadow-[inset_0_1px_1px_#ffffff66,0_3px_6px_-3px_#071020aa] backdrop-blur-[1px]",
        small ? "min-h-6 px-2.5 text-[11px]" : "min-h-8 px-3.5 text-[13px]", className)}>
      <GlassLayer material="clear" tint={0.77} blur={1} optics={optics} pull={false} pulse={status} pulseHold={0.11} />
      <span aria-hidden className="pointer-events-none absolute inset-[1px] rounded-full"
        style={{ background: "linear-gradient(165deg,color-mix(in srgb,var(--glass-glint) 29%,transparent),transparent 43% 67%,color-mix(in srgb,var(--glass-glint) 18%,transparent))" }} />
      {pulse && <span aria-hidden className="pointer-events-none absolute inset-[2px] hidden rounded-full motion-safe:block motion-safe:animate-pulse"
        style={{ boxShadow: "inset 0 -2px 5px color-mix(in srgb,var(--glass-glint) 40%,transparent)" }} />}
      <span className={cn("relative inline-flex min-w-0 items-center", small ? "gap-1" : "gap-1.5")} style={{ scale: "var(--glass-bend, 1)" }}>
        {showIcon && <span aria-hidden className="inline-flex shrink-0">
          <Roll identity={status} reduced={reduced}>
            {icon ?? <Icon strokeWidth={2.3} className={cn(small ? "size-3" : "size-3.5", status === "loading" && "motion-safe:animate-spin")} />}
          </Roll>
        </span>}
        {children != null && <Roll identity={key} reduced={reduced}>{children}</Roll>}
      </span>
    </motion.span>
  );
}

export default GlassAnimatedBadge;
