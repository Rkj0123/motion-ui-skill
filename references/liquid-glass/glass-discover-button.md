---
title: "Glass Discover Button"
verb: "Scan"
category: "liquid-glass"
license: "MIT"
---

# Glass Discover Button

The radar capsule keeps the same sweep in its link and button forms. A press focuses the bezel around the radar scan while the original gradient border continues above the glass.

```bash
npx motion-ui-skill add glass-discover-button
```

```tsx
import { GlassDiscoverButton } from "@/components/liquid-glass/glass-discover-button";

<GlassDiscoverButton label="Discover components" />
```

The [source API](../../references/craft/discover-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
