"use client";

import { forwardRef } from "react";
import { AnalogClockWidget as GlassDial, type AnalogClockWidgetProps } from "./lanes/cards/analog-glass-dial";

export type GlassAnalogClockRomanProps = AnalogClockWidgetProps;
export type { AnalogClockFaceVariant } from "./lanes/cards/analog-glass-dial";
export const AnalogClockWidget = forwardRef<HTMLDivElement, AnalogClockWidgetProps>(
  function AnalogClock({ variant = "roman", ...props }, ref) {
    return <GlassDial variant={variant} {...props} ref={ref} />;
  }
);

export { AnalogClockWidget as GlassAnalogClockRoman };
