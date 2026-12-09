"use client";

import { motion, useMotionTemplate, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { SPRING_MOUSE } from "../../lib/ease";
import { useHoverCapable } from "../../lib/hooks/use-hover-capable";
import { GlassCard } from "./glass-card";

export interface GlassTiltCardProps {
  children: ReactNode;
  max?: number;
  glare?: boolean;
  className?: string;
}

export function GlassTiltCard({ children, max = 12, glare = true, className }: GlassTiltCardProps) {
  const anchor = useRef<HTMLDivElement>(null);
  const canHover = useHoverCapable();
  const reduce = useMotionPreference();
  const enabled = canHover && !reduce;
  const x = useSpring(0, SPRING_MOUSE);
  const y = useSpring(0, SPRING_MOUSE);
  const rotateX = useTransform(y, value => -value * max / 2);
  const rotateY = useTransform(x, value => value * max / 2);
  const highlightX = useTransform(x, value => 50 + value * 48);
  const highlightY = useTransform(y, value => 50 + value * 48);
  const highlight = useMotionTemplate`radial-gradient(ellipse at ${highlightX}% ${highlightY}%, rgb(255 255 255 / 45%), transparent 58%)`;
  const shine = useSpring(0, SPRING_MOUSE);

  useEffect(() => {
    if (!enabled) {
      x.jump(0);
      y.jump(0);
      shine.jump(0);
    }
  }, [enabled, x, y, shine]);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || event.pointerType !== "mouse" || !anchor.current) return;
    const box = anchor.current.getBoundingClientRect();
    if (!box.width || !box.height) return;
    x.set(Math.max(-1, Math.min(1, 2 * (event.clientX - box.left) / box.width - 1)));
    y.set(Math.max(-1, Math.min(1, 2 * (event.clientY - box.top) / box.height - 1)));
    shine.set(1);
  }

  function release() {
    x.set(0);
    y.set(0);
    shine.set(0);
  }

  return (
    <div ref={anchor} className="inline-grid min-w-0 max-w-full [perspective:1000px]"
      onPointerMove={move} onPointerLeave={release} onPointerCancel={release}>
      <motion.div className="grid min-w-0" style={enabled ? { rotateX, rotateY } : undefined}>
        <GlassCard className={className}>
          {glare && enabled && (
            <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]"
              style={{ background: highlight, opacity: shine }} />
          )}
          <div className="relative">{children}</div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

export default GlassTiltCard;
