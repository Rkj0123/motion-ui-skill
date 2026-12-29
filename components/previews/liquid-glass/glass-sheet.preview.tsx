"use client";

import React from "react";
import { SheetTrigger, SheetContent, SheetTitle, SheetDescription } from "@/components/liquid-glass/glass-sheet";
import { Sheet as Sheet } from "@/components/liquid-glass/glass-sheet";

export function SheetPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <Sheet children={<><SheetTrigger>Open sheet</SheetTrigger><SheetContent><SheetTitle>Project settings</SheetTitle><SheetDescription>Adjust your workspace preferences.</SheetDescription></SheetContent></>} />
      </div>
    </div>
  );
}

export { SheetPreview as GlassSheetPreview };
export default SheetPreview;
