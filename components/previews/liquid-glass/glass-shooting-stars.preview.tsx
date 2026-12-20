"use client";

import { GlassShootingStars } from "@/components/liquid-glass/glass-shooting-stars";

export function GlassShootingStarsPreview() {
  return <div className="w-full min-w-0 max-w-md space-y-2"><div className="h-52 overflow-hidden rounded-2xl">
    <GlassShootingStars tabIndex={0} role="button" aria-label="Launch a shooting star" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px]" starCount={70} interval={2800}/>
    </div><p className="text-xs text-muted-foreground">Click the sky or press Enter to launch a star.</p></div>;
}
