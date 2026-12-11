# Glass Morphing Blob

The original spring-morphed silhouette forms a colored glass bead whose curved edge catches a moving highlight.

The source spring changes the SVG contour; lighting uses its changing alpha surface, and pointer movement shifts the highlight and bead center.

```tsx
import { GlassMorphingBlob } from "@/components/liquid-glass/glass-morphing-blob";

<GlassMorphingBlob width={300} height={220} baseRadius={72} variance={13} />
```

The SVG lighting responds to the actual outline, not a rounded overlay. The original point count, spring, coloration and cursor controls remain available. Offscreen or reduced-motion scenes draw a still bead without a simulation. No WebGL or external images are required.
