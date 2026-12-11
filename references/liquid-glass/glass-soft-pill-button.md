---
title: "Glass Floating Pill"
verb: "Settle"
category: "liquid-glass"
license: "MIT"
---

# Glass Floating Pill

An oval lens floats over a soft shadow and keeps its native one-pixel press. The source owns the downward nudge; the optical shadow independently contracts against the oval.

```bash
npx motion-ui-skill add glass-soft-pill-button
```

```tsx
import { GlassSoftPillButton } from "@/components/liquid-glass/glass-soft-pill-button";

<GlassSoftPillButton variant="light">Continue</GlassSoftPillButton>
```

The [source API](../../references/craft/soft-pill-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
