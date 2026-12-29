"use client";

import { GlassInputGroupField as InputGroupField } from "../../liquid-glass/glass-input-group-field";

export function GlassInputGroupFieldPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <InputGroupField className="min-w-0 max-w-full" />
    </div>
  );
}