"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { forwardRef, useState } from "react";
import { SPRING_BOUNCE } from "../../lib/ease";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { cn } from "../../lib/utils";
import type { LikeButtonProps } from "../buttons/like-button";
import { actionOptics, actionSurface } from "./actions/action-material";
import { GlassLayer } from "./glass-layer";

export type GlassLikeButtonProps = LikeButtonProps;

const beads = [[-12,-8], [2,-15], [14,-6], [12,8], [-3,14], [-14,4]];

export const GlassLikeButton = forwardRef<HTMLButtonElement, GlassLikeButtonProps>(
  function GlassLikeButton({ label = "Like", likedLabel = "Liked", defaultLiked = false,
    count = 128, onClick, className, ...props }, ref) {
    const [liked, setLiked] = useState(defaultLiked);
    const [touched, setTouched] = useState(false);
    const reduced = useMotionPreference();
    const shown = count + (liked && !defaultLiked ? 1 : 0);

    return (
      <button ref={ref} type="button" aria-pressed={liked} aria-label={liked ? likedLabel : label}
        {...props} data-slot="like-button" data-glass-host="" onClick={event => {
          onClick?.(event);
          setTouched(true);
          setLiked(previous => !previous);
        }} className={cn(actionSurface, liked ? "bg-rose-800" : "bg-stone-700", className)}>
        <GlassLayer material="clear" tint={liked ? .66 : .70} optics={{...actionOptics, tintColor: liked ? "#7f213f" : "#353038", refraction: 1.48, bendDepth: .7}} pulse={liked} swell={!reduced} pull={false} />
        <span aria-hidden className="relative grid size-5 place-items-center">
          {liked && touched && !reduced && beads.map(([x, y]) => (
            <motion.i key={x} className="pointer-events-none absolute size-1 rounded-full border border-rose-100/70 bg-rose-200"
              initial={{ opacity: 0.85, scale: 0.6 }} animate={{ x, y, opacity: 0, scale: 0.18 }}
              transition={{ duration: 0.38, ease: "easeOut" }} />
          ))}
          <motion.span initial={false} animate={{ scale: liked && !reduced ? 1.12 : 1 }}
            transition={reduced ? { duration: 0 } : SPRING_BOUNCE}>
            <Heart size={17} className={cn("transition-[fill] duration-200 motion-reduce:transition-none", liked ? "fill-current" : "fill-transparent")} />
          </motion.span>
        </span>
        <span className="relative tabular-nums">{shown.toLocaleString()}</span>
      </button>
    );
  },
);

export default GlassLikeButton;
