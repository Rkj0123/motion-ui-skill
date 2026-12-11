---
title: "Glass Animated CTA Buttons"
verb: "Extend"
category: "liquid-glass"
license: "MIT"
---

# Glass Animated CTA Buttons

Keyboard focus and hover extend the arrow with the original wide CTA. As the arrow extends, the dark key tightens its endcaps and catches a brighter reflection.

```bash
npx motion-ui-skill add glass-expanding-arrow-button
```

```tsx
import { GlassExpandingArrowButton } from "@/components/liquid-glass/glass-expanding-arrow-button";

<GlassExpandingArrowButton>Book a demo</GlassExpandingArrowButton>
```

The [source API](../../references/motion/expanding-arrow-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
