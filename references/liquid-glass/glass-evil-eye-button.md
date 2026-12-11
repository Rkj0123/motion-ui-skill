---
title: "Glass Evil Eye Button"
verb: "Watch"
category: "liquid-glass"
license: "MIT"
---

# Glass Evil Eye Button

The eyelid, pupil and original pointer-tracking canvas remain visible behind a label. Pressing flashes the outer obsidian rim without refracting away the eye or moving its tracking plane.

```bash
npx motion-ui-skill add glass-evil-eye-button
```

```tsx
import { GlassEvilEyeButton } from "@/components/liquid-glass/glass-evil-eye-button";

<GlassEvilEyeButton>Observe</GlassEvilEyeButton>
```

The [source API](../../references/craft/evil-eye-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
