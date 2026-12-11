---
title: "Glass Theme Toggle"
verb: "Sweep"
category: "liquid-glass"
license: "MIT"
---

# Glass Theme Toggle

Four source View Transition styles still switch the app appearance from the chosen origin. The same light/dark toggle changes the lens pigment and turns the original moon/sun mark.

```bash
npx motion-ui-skill add glass-theme-toggle
```

```tsx
import { GlassThemeToggle } from "@/components/liquid-glass/glass-theme-toggle";

<GlassThemeToggle variant="circle" className="size-11 rounded-full" />
```

The [source API](../../references/motion/theme-toggle.md) defines the input, variants and callbacks. The [native glass reference](./glass-sweep.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
