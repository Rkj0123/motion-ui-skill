---
title: "Glass Learn More Hover"
verb: "Point"
category: "liquid-glass"
license: "MIT"
---

# Glass Learn More Hover

The editorial link keeps its underline and looping directional arrow. Hovering draws a thin lens along the same link as the underline arrives; leaving removes the accent.

```bash
npx motion-ui-skill add glass-learn-more-hover
```

```tsx
import { GlassLearnMoreHover } from "@/components/liquid-glass/glass-learn-more-hover";

<GlassLearnMoreHover label="Read the guide" href="#guide" />
```

The [source API](../../references/motion/learn-more-hover.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
