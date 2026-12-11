# Glass Stopwatch

A chronograph keeps its centiseconds crisp while its start crown changes tint and bevel between running and paused.

Start changes the crown from green to amber and drives the elapsed-minute strip. Pause freezes the readout; Reset and Stop return it to zero.

```tsx
import { GlassStopwatch } from "@/components/liquid-glass/glass-stopwatch";

<GlassStopwatch  />
```

The native start, pause, stop, and reset meanings remain. Time is computed from a monotonic clock. Reduced motion keeps the readout accurate but stops the decorative sweep; the tinted CSS crown works without WebGL.
