"use client";

import { AlertTriangle, Check, Circle, Info, LoaderCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import type { AnimatedBadgeProps, AnimatedBadgeStatus } from "../motion/animated-badge";
import { cn } from "../../lib/utils";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { SPRING_SWAP } from "../../lib/ease";
import { GlassLayer } from "./glass-layer";

export type GlassAnimatedBadgeProps = AnimatedBadgeProps;

const indicators = {
  neutral: { Icon: Circle, color: "bg-slate-600" },
  info: { Icon: Info, color: "bg-sky-700" },
  success: { Icon: Check, color: "bg-emerald-700" },
  warning: { Icon: AlertTriangle, color: "bg-amber-800" },
  danger: { Icon: X, color: "bg-rose-700" },
  loading: { Icon: LoaderCircle, color: "bg-indigo-700" },
} satisfies Record<AnimatedBadgeStatus, { Icon: typeof Check; color: string }>;

const optics = { bendMode: "radial", frostMix: 1, dispersion: 0, cursorLight: false, dark: { tintColor: "#252a35", tint: 0.78 } } as const;

function Roll({ identity, children }: { identity: string | number; children: ReactNode }) {
  const reduce = useMotionPreference();
  return (
    <span className="relative inline-flex min-w-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.span key={identity} className="inline-flex min-w-0 items-center"
          initial={reduce ? false : { y: "65%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={reduce ? { duration: 0 } : SPRING_SWAP}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function GlassAnimatedBadge({
  status = "neutral", size = "md", children, icon, showIcon = true,
  pulse = status === "loading", contentKey, className, ...rest
}: GlassAnimatedBadgeProps) {
  const { Icon, color } = indicators[status];
  const small = size === "sm";
  const key = contentKey ?? (typeof children === "string" || typeof children === "number" ? children : status);
  return (
    <motion.span {...rest} data-glass-host=""
      className={cn("relative inline-flex max-w-full items-center rounded-full border border-white/55 bg-white/85 font-semibold text-neutral-900 tabular-nums backdrop-blur-sm dark:bg-slate-900/80 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
        small ? "min-h-6 gap-1.5 px-2 py-0.5 text-[11px]" : "min-h-8 gap-2 px-3 py-1 text-xs", className)}>
      <GlassLayer material="clear" tint={0.85} blur={3} swell={false} optics={optics} />
      {pulse && <span aria-hidden className="pointer-events-none absolute inset-px hidden rounded-full bg-current/10 motion-safe:block motion-safe:animate-pulse" />}
      {showIcon && <span aria-hidden className="relative inline-flex shrink-0">
        <Roll identity={status}>
          <span className={cn("inline-grid place-items-center rounded-full text-white [&>svg]:size-[70%]", small ? "size-3.5" : "size-4", color)}>
            {icon ?? <Icon aria-hidden strokeWidth={2.5} className={status === "loading" ? "motion-safe:animate-spin" : undefined} />}
          </span>
        </Roll>
      </span>}
      {children != null && <Roll identity={key}>{children}</Roll>}
    </motion.span>
  );
}

export default GlassAnimatedBadge;
