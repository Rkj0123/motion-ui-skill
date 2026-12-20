# Glass Hydration

An etched glass bottle raises its curved waterline and refracts the submerged measurement marks each time a glass is logged.

Tap or press the original button to advance the native count: the meniscus climbs one step and clears on the tap after the goal.

```tsx
import { GlassHydration } from "@/components/liquid-glass/glass-hydration";

<GlassHydration glasses={5} goal={8} label="glasses" />
```

The count and goal remain unfiltered text. Button props and ref, custom labels and disabled state stay available. Reduced motion snaps to the new level. The bottle is self-contained SVG and needs no GPU.
