# Glass V Prism

A triangular glass prism splits an aimed ray into seven wavelengths, including internal reflection at steep exit angles.

Drag or rotate the beam by keyboard: each wavelength finds its own entry and exit using Snell’s law and reflects inside the prism when transmission fails.

```tsx
import { GlassVPrism } from "@/components/liquid-glass/glass-v-prism";
import { DARK_PRESET } from "@/components/craft/v-prism-settings";

<GlassVPrism settings={DARK_PRESET} />
```

The source scene settings tune the refractive index, roughness, thickness, tint, bloom and lighting. This is an analytic cross-section, not the original remote GLB and bloom pipeline. Its local SVG is interactive without WebGL or a CDN. The ray redraws only on input or prop changes, so reduced motion has no idle animation to suppress.
