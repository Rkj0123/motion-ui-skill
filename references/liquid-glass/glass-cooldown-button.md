---
title: "Glass Cooldown Button"
verb: "Drain"
category: "liquid-glass"
license: "MIT"
---

# Glass Cooldown Button

The radial lockout and optional remaining-time label stay attached to their original timer. The glass frosts on lockout and clears as the radial timer drains; ignored repeat activations do not restart the visual.

```bash
npx motion-ui-skill add glass-cooldown-button
```

```tsx
import { GlassCooldownButton } from "@/components/liquid-glass/glass-cooldown-button";

<GlassCooldownButton cooldown={2200} />
```

The [source API](../../references/craft/cooldown-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
