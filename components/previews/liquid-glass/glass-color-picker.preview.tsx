"use client";

import { GlassColorPicker as ColorPicker } from "../../liquid-glass/glass-color-picker";
import { useState } from "react";

export function GlassColorPickerPreview() {
  const [color, setColor] = useState("#3b82f6");

  return (
    <div className="p-8">
      <ColorPicker value={color} onChange={(val) => setColor(val)} />
    </div>
  );
}