"use client";

import { denimDetail, denimCut } from "@/components/liquid-glass/lanes/typography/print-plates";
import { DenimProductEditorialCard } from "@/components/liquid-glass/glass-denim-product-editorial";

export function GlassDenimProductEditorialPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <DenimProductEditorialCard detailImage={denimDetail} outfitImage={denimCut} className="min-w-0 max-w-full" />
    </div>
  );
}