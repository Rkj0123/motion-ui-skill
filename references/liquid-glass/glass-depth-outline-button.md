---
title: "Glass Depth Outline"
verb: "Trace"
category: "liquid-glass"
license: "MIT"
---

# Glass Depth Outline

A transparent outline key holds its lifted top lip and secondary-action silhouette. A press brings the outline closer and sharpens the once-wide refractive lip.

```bash
npx motion-ui-skill add glass-depth-outline-button
```

```tsx
import { GlassDepthOutlineButton } from "@/components/liquid-glass/glass-depth-outline-button";

<GlassDepthOutlineButton>See details</GlassDepthOutlineButton>
```

The [source API](../../references/craft/depth-outline-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
