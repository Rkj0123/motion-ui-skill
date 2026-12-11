"use client";

import { motion, useSpring } from "motion/react";
import { forwardRef, useEffect, useRef, type ComponentPropsWithRef, type ComponentType, type PointerEvent } from "react";
import { SPRING_MOUSE } from "../../lib/ease";
import { useHoverCapable } from "../../lib/hooks/use-hover-capable";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { followGlass, GlassLayer, type GlassOptics } from "./glass-layer";

type BackdropProps = ComponentPropsWithRef<"div">;

// Long cylindrical lenses cross the grain. Round lenses collect a wash of color.
// The wider flat face of a tablet leaves geometric intersections legible.
const cuts = {
  cylinder: { width: "18%", height: "74%", borderRadius: "999px", zoom: 1.15 },
  pebble: { width: "min(42%, 10rem)", aspectRatio: "1", borderRadius: "50%", zoom: 1.12 },
  tablet: { width: "40%", height: "57%", borderRadius: "18%", zoom: 1.07 },
} as const;

export function createGlassBackground(
  Source: ComponentType<BackdropProps>, name: string, cut: keyof typeof cuts,
  placement: "left" | "right",
) {
  const { zoom, ...shape } = cuts[cut];
  const optics: GlassOptics = {
    bendMode: "bezel", zoom, refraction: 1.65, bendDepth: 0.45, rimShine: 0.78,
    dispersion: 0.23, saturation: 1.16, shadow: 0.25, dark: { tint: 0.08 },
  };
  const Background = forwardRef<HTMLDivElement, BackdropProps>(function GlassBackground({
    children, onPointerMove, onPointerLeave, onPointerCancel, ...props
  }, ref) {
    const host = useRef<HTMLDivElement>(null);
    const hover = useHoverCapable();
    const reduced = useMotionPreference();
    const x = useSpring(0, SPRING_MOUSE);
    const y = useSpring(0, SPRING_MOUSE);
    useEffect(() => {
      if (reduced || !hover) { x.jump(0); y.jump(0); }
    }, [hover, reduced, x, y]);

    function target(dx: number, dy: number) {
      x.set(dx);
      y.set(dy);
      if (host.current) followGlass(host.current);
    }

    function track(event: PointerEvent<HTMLDivElement>) {
      onPointerMove?.(event);
      if (event.defaultPrevented || reduced || !hover || event.pointerType !== "mouse") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      if (bounds.width && bounds.height) {
        target(((event.clientX - bounds.left) / bounds.width - 0.5) * 40,
          ((event.clientY - bounds.top) / bounds.height - 0.5) * 28);
      }
    }

    return (
      <Source {...props} ref={ref} data-glass-background=""
        onPointerMove={track} onPointerLeave={event => { onPointerLeave?.(event); target(0, 0); }}
        onPointerCancel={event => { onPointerCancel?.(event); target(0, 0); }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] flex items-center">
          <motion.div ref={host} data-glass-host=""
          className="pointer-events-none absolute border border-white/40 bg-white/10 shadow-[inset_0_1px_2px_#ffffff99,inset_0_-1px_3px_#26324842,0_8px_20px_-8px_#0b19374d] backdrop-blur-[1px]"
          style={{ ...shape, [placement]: "15%", x, y }}>
          <GlassLayer material="clear" backdrop="[data-glass-background]" optics={optics}
            blur={0.5} tint={0.09} slack={28} swell={false} />
          </motion.div>
        </div>
        {children}
      </Source>
    );
  });
  Background.displayName = name;
  return Background;
}
