"use client";

import { useState } from "react";
import { GlassCursorFollower } from "@/components/liquid-glass/glass-cursor-follower";
export function GlassCursorFollowerPreview() {
  const [inside, setInside] = useState(false);
  return <div className="relative w-full min-w-0 max-w-md overflow-hidden rounded-2xl bg-[#e0e8d7] p-4 text-[#1a3324]" onPointerEnter={e=>setInside(e.pointerType!=="touch")} onPointerLeave={()=>setInside(false)}>
    <svg aria-hidden="true" viewBox="0 0 240 78" className="w-full"><g fill="none" stroke="#72927f" strokeWidth="1.4">
      {[0,1,2,3,4,5].map(n=><path key={n} d={`M-25 ${35+n*8} C8 ${-23+n*4},65 ${115-n*3},121 ${58-n*5} S190 ${19+n*3},265 ${7+n*7}`}/>)}
    </g></svg>
    <p className="font-serif text-xl">Contour study</p><p className="text-xs">Move a pointer across the lines to inspect the lens.</p>
    {inside && <GlassCursorFollower size={46} className="rounded-full" />}
  </div>;
}
export default GlassCursorFollowerPreview;
