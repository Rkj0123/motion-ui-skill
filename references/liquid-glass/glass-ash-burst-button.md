---
title: "Glass Ash Burst Button"
verb: "Ember"
category: "liquid-glass"
license: "MIT"
---

# Glass Ash Burst Button

A dark glass key still launches free-falling ash from the source physics simulation. The native firing flag heats the glass pigment to ember, then restores its cool edge without interrupting airborne particles.

```bash
npx motion-ui-skill add glass-ash-burst-button
```

```tsx
import { GlassAshBurstButton } from "@/components/liquid-glass/glass-ash-burst-button";

<GlassAshBurstButton>Scatter ash</GlassAshBurstButton>
```

The [source API](../../references/craft/ash-burst-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
