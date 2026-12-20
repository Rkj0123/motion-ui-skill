"use client";

import { GlassScrollVelocityText } from "@/components/liquid-glass/glass-scrollvelocitytext";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useRef } from "react";
export function GlassScrollVelocityTextPreview() {
  const scroll=useRef<HTMLDivElement>(null);
  return <TypeSpecimen title="Scroll the galley" actions={<><TypeKey onClick={()=>scroll.current?.scrollBy(0,70)}>Advance</TypeKey><TypeKey onClick={()=>scroll.current?.scrollTo(0,0)}>Rewind</TypeKey></>}>
    <div ref={scroll} tabIndex={0} aria-label="Scrollable galley" className="h-24 overflow-auto rounded-lg border border-border p-2">
      <div style={{height:260}}><GlassScrollVelocityText as="p" text="Spaced type." scrollContainerRef={scroll} expandDistance={160} maxLetterSpacing={.25} maxScale={1.05} fadeStart={.75} className="sticky top-2 w-fit max-w-full text-xl font-semibold" /></div>
    </div>
  </TypeSpecimen>;
}
export default GlassScrollVelocityTextPreview;
