"use client";

import { useState } from "react";
import { GlassProgress } from "../../liquid-glass/glass-progress";

export function GlassProgressPreview() {
  const [value, setValue] = useState(25);
  return <div className="grid w-full min-w-0 max-w-sm gap-4 p-3">
    <GlassProgress value={value} label="Export progress" showValue />
    <button data-feedback-optic="key" type="button" className="justify-self-start rounded-full bg-slate-700 px-3 py-2 text-sm text-white"
      onClick={() => setValue(previous => previous === 100 ? 0 : previous + 25)}>
      {value === 100 ? "Reset export" : "Advance export"}
    </button>
  </div>;
}
export default GlassProgressPreview;
