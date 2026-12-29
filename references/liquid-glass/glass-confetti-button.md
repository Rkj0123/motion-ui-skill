---
title: "Glass Confetti Button"
verb: "Celebrate"
category: "liquid-glass"
license: "MIT"
---

# Glass Confetti Button

The native burst fires from the activated control and keeps its configurable particle colors. The same firing flag that launches the confetti flashes a gold rim, then releases the ink-colored key.

```bash
npx motion-ui-skill add glass-confetti-button
```

```tsx
import { GlassConfettiButton } from "@/components/liquid-glass/glass-confetti-button";

<GlassConfettiButton label="Celebrate" />
```

The [source API](../../references/craft/confetti-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
