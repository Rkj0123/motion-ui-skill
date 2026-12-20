"use client";

import { UserCheck, UserPlus } from "lucide-react";
import { forwardRef, useState } from "react";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { cn } from "../../lib/utils";
import type { FollowButtonProps } from "../buttons/follow-button";
import { actionOptics, actionSurface } from "./actions/action-material";
import { GlassLayer } from "./glass-layer";

export type GlassFollowButtonProps = FollowButtonProps;

const labelLayer = "col-start-1 row-start-1 inline-flex min-w-0 items-center justify-center gap-2 transition-[opacity,transform] duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none";

export const GlassFollowButton = forwardRef<HTMLButtonElement, GlassFollowButtonProps>(
  function GlassFollowButton({ label = "Follow", followingLabel = "Following",
    defaultFollowing = false, className, onClick, ...props }, ref) {
    const [following, setFollowing] = useState(defaultFollowing);
    const reduced = useMotionPreference();
    return (
      <button ref={ref} type="button" aria-pressed={following} {...props} data-slot="follow-button"
        data-glass-host="" onClick={event => {
          setFollowing(previous => !previous);
          onClick?.(event);
        }} className={cn(actionSurface, following ? "bg-slate-200 text-slate-900" : "bg-indigo-950", className)}>
        <GlassLayer material="clear" tint={following ? .47 : .71} optics={{...actionOptics, tintColor: following ? "#e0e7f2" : "#282447", refraction: 1.6, rimShine: following ? .86 : .62}} pulse={following} swell={!reduced} pull={false} />
        <span className="relative grid">
          <span aria-hidden={following} className={cn(labelLayer, following ? "-translate-y-1 opacity-0" : "opacity-100")}>
            <UserPlus aria-hidden size={16} />{label}
          </span>
          <span aria-hidden={!following} className={cn(labelLayer, following ? "opacity-100" : "translate-y-1 opacity-0")}>
            <UserCheck aria-hidden size={16} />{followingLabel}
          </span>
        </span>
      </button>
    );
  },
);

export default GlassFollowButton;
