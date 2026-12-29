"use client";

import { motion, useMotionTemplate, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { SPRING_MOUSE } from "../../lib/ease";
import { useHoverCapable } from "../../lib/hooks/use-hover-capable";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { cn } from "../../lib/utils";
import { followGlass, GlassLayer, type GlassOptics } from "./glass-layer";

export interface GlassTiltCardProps {
  children: ReactNode;
  max?: number;
  glare?: boolean;
  className?: string;
}

const optics: GlassOptics = {
  bendMode: "bezel", bendDepth: 0.27, refraction: 1.65, zoom: 1.025,
  tintColor: "#101c33", dark: { tint: 0.68 }, dispersion: 0.26,
  rimShine: 0.64, saturation: 1.22, frostMix: 0.48, shadow: 0.28,
  borderColor: "#dff7ff", borderWidth: 0.8, borderAlpha: 0.38,
  cursorLight: false,
};

const edgeMask: CSSProperties = {
  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  maskComposite: "exclude",
};

export function GlassTiltCard({ children, max = 12, glare = true, className }: GlassTiltCardProps) {
  const host = useRef<HTMLDivElement>(null);
  const canHover = useHoverCapable();
  const reduced = useMotionPreference();
  const enabled = canHover && !reduced;
  const x = useSpring(0, SPRING_MOUSE);
  const y = useSpring(0, SPRING_MOUSE);
  const rotateX = useTransform(() => -y.get() * max / 2);
  const rotateY = useTransform(() => x.get() * max / 2);
  const azimuth = useTransform(() => 138 + x.get() * 68 - y.get() * 34);
  const sweep = useTransform(() => 42 + x.get() * 32 + y.get() * 12);
  const rim = useMotionTemplate`conic-gradient(from ${azimuth}deg, transparent 2%, #def6ff 13%, #bde2ff66 22%, transparent 32% 51%, #fff0c4cf 67%, transparent 78%)`;
  const reflection = useMotionTemplate`linear-gradient(112deg, transparent 0%, rgb(221 245 255 / 11%) 46%, rgb(255 255 255 / 19%) 49%, transparent 58%) ${sweep}% 50% / 320% 100%`;

  useEffect(() => {
    if (!enabled) {
      const moved = x.get() !== 0 || y.get() !== 0;
      x.jump(0); y.jump(0);
      if (moved && host.current) followGlass(host.current);
    }
  }, [enabled, x, y]);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!enabled || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height) return;
    x.set(Math.max(-1, Math.min(1, 2 * (event.clientX - box.left) / box.width - 1)));
    y.set(Math.max(-1, Math.min(1, 2 * (event.clientY - box.top) / box.height - 1)));
    if (host.current) followGlass(host.current);
  }

  function settle() {
    if (!enabled) return;
    x.set(0); y.set(0);
    if (host.current) followGlass(host.current);
  }

  return (
    <div className="inline-grid min-w-0 max-w-full [perspective:850px]"
      onPointerMove={move} onPointerLeave={settle} onPointerCancel={settle}>
      <motion.div className="grid min-w-0" style={enabled ? { rotateX, rotateY } : undefined}>
        <div ref={host} data-glass-host="" className={cn("relative isolate rounded-[24px] border border-white/35 bg-[#101c33]/70 text-white shadow-[0_14px_24px_-12px_#050c24aa] backdrop-blur-[2px]", className)}>
          <GlassLayer material="clear" blur={1.5} tint={0.66} swell={false} optics={optics} />
          <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1.5px]"
            style={{ ...edgeMask, background: glare && enabled ? rim : "linear-gradient(145deg,#ecfaffb3,transparent 44%,#d7e6ff66)" }} />
          {glare && enabled && <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: reflection }} />}
          <div className="relative min-w-0">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}

export default GlassTiltCard;
