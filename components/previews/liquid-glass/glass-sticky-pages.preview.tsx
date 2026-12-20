"use client";

import { GlassStickyPages } from "@/components/liquid-glass/glass-sticky-pages";
const pages = [
  { id:"river", bg:"bg-[#163c41]", content:<div className="grid h-full place-items-center text-3xl font-serif text-white">River</div> },
  { id:"moss", bg:"bg-[#486743]", content:<div className="grid h-full place-items-center text-3xl font-serif text-white">Moss</div> },
  { id:"clay", bg:"bg-[#9b604d]", content:<div className="grid h-full place-items-center text-3xl font-serif text-white">Clay</div> },
];
export function GlassStickyPagesPreview() {
  return <div tabIndex={0} role="region" aria-label="Scroll through the three sample pages" className="h-48 w-full min-w-0 max-w-md overflow-y-auto rounded-2xl">
    <GlassStickyPages pageHeight="11rem" stackOffset={8} pages={pages}/>
  </div>;
}
export default GlassStickyPagesPreview;
