---
title: "Glass Tactile 3D Icon"
verb: "Cap"
category: "liquid-glass"
license: "MIT"
---

# Glass Tactile 3D Icon

A square glass key keeps its icon centered and its accessible label separate. Pressing concentrates the light into a tighter square rim without shifting the icon.

```bash
npx motion-ui-skill add glass-3d-icon-button
```

```tsx
import { GlassThreeDIconButton } from "@/components/liquid-glass/glass-3d-icon-button";
import { Settings } from "lucide-react";

<GlassThreeDIconButton label="Open settings"><Settings aria-hidden size={17} /></GlassThreeDIconButton>
```

The [source API](../../references/craft/3d-icon-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
