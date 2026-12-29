---
title: "Glass Neon Edge Button"
verb: "Orbit"
category: "liquid-glass"
license: "MIT"
---

# Glass Neon Edge Button

One light still runs around the source control instead of behind its label. Pressing temporarily sharpens the stationary glass rim under the orbiting neon edge.

```bash
npx motion-ui-skill add glass-neon-edge-button
```

```tsx
import { GlassNeonEdgeButton } from "@/components/liquid-glass/glass-neon-edge-button";

<GlassNeonEdgeButton>Deploy preview</GlassNeonEdgeButton>
```

The [source API](../../references/motion/neon-edge-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
