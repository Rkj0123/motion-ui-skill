---
title: "Glass Tactile 3D"
verb: "Depress"
category: "liquid-glass"
license: "MIT"
---

# Glass Tactile 3D

A rectangular key keeps its three native sizes, icon size and three material variants. Pressing shortens the lower bevel and brings its shadow up against the key; release restores its height.

```bash
npx motion-ui-skill add glass-3d-button
```

```tsx
import { GlassThreeDButton } from "@/components/liquid-glass/glass-3d-button";

<GlassThreeDButton variant="solid">Run build</GlassThreeDButton>
```

The [source API](../../references/craft/3d-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
