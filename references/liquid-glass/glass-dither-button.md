---
title: "Glass Dither Button"
verb: "Dither"
category: "liquid-glass"
license: "MIT"
---

# Glass Dither Button

The original pixel grid continues its ordered wave above a hard-edged glass body. Pressing tightens that rectangular rim while the source dither remains pixel-crisp rather than becoming a blurred texture.

```bash
npx motion-ui-skill add glass-dither-button
```

```tsx
import { GlassDitherButton } from "@/components/liquid-glass/glass-dither-button";

<GlassDitherButton>Raster</GlassDitherButton>
```

The [source API](../../references/craft/dither-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
