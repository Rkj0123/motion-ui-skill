"use client";

import { GlassMeteors } from "@/components/liquid-glass/glass-meteors";

export function GlassMeteorsPreview() {
  return <div className="relative h-48 w-full min-w-0 max-w-md overflow-hidden rounded-2xl" style={{ background: "radial-gradient(ellipse at 16% 15%,#20364e,#101826 76%)" }}>
    <GlassMeteors number={24} color="#e4fcfb" trailColor="#87d5dc" minDelay={0} maxDelay={.5} minDuration={2.4} maxDuration={5}/>
  </div>;
}
