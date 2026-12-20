# Glass Organic Shimmer

A narrow clear caustic sweeps over a card, bending the print beneath it before resting between passes.

The original shimmer period drives one refracting stripe across the content; the added 1.2-second dwell separates successive passes.

```tsx
import { GlassOrganicShimmer } from "@/components/liquid-glass/glass-organic-shimmer";

<GlassOrganicShimmer duration={2.4} />
```

Children remain clickable beneath the pointer-transparent lens. Without children the card shows a three-line skeleton. Reduced motion parks the stripe; offscreen and hidden scenes do not run the sweep. The beveled CSS stripe stays visible if WebGL2 is unavailable.
