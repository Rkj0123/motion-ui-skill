---
title: "Glass Minecraft Button"
verb: "Mine"
category: "liquid-glass"
license: "MIT"
---

# Glass Minecraft Button

Repeated hits still crack the pixel block and release its collectible. Each mining hit scores the glass rim on the block; the dropped item has a separate, square optical face.

```bash
npx motion-ui-skill add glass-minecraft-button
```

```tsx
import { GlassMinecraftButton } from "@/components/liquid-glass/glass-minecraft-button";

<GlassMinecraftButton>Mine</GlassMinecraftButton>
```

The [source API](../../references/craft/minecraft-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
