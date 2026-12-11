---
title: "Glass Sticky Button"
verb: "Pull"
category: "liquid-glass"
license: "MIT"
---

# Glass Sticky Button

The native capture field attracts the control and keeps its tilt and parallax. Its original cursor-following spring moves the material; pressing shortens its bevel without introducing a second pull.

```bash
npx motion-ui-skill add glass-sticky-button
```

```tsx
import { GlassStickyButton } from "@/components/liquid-glass/glass-sticky-button";

<GlassStickyButton>Magnet</GlassStickyButton>
```

The [source API](../../references/craft/sticky-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
