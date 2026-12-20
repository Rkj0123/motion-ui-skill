"use client";

import { GlassInputClearWithDissolve as InputClearWithDissolve } from "../../liquid-glass/glass-input-clear-with-dissolve";

export function GlassInputClearWithDissolvePreview() {
  return (
    <div className="flex items-center justify-center p-8">
      <InputClearWithDissolve defaultValue="Dynamic Motion Primitives" />
    </div>
  );
}