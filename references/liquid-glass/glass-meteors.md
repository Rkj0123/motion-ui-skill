# Glass Meteors

A passing meteor breaks at the edge of a diagonal glass slab and continues as a displaced, doubled streak inside it.

The head and tail cross the slab boundary on one shared timeline; only the portion inside is shifted, magnified and faintly doubled.

```tsx
import { GlassMeteors } from "@/components/liquid-glass/glass-meteors";

<GlassMeteors number={24} angle={215} trailColor="#87d5dc" />
```

SVG instances reuse exactly the same streak geometry and clock on either side of the slab; there is no second particle simulation or WebGL context. Color, count, angle, tail length, duration, delay and children follow the source. Reduced motion hides the shower. Give the positioned parent a height.
