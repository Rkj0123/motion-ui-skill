---
title: "Glass Minimal Button"
verb: "Lift"
category: "liquid-glass"
license: "MIT"
---

# Glass Minimal Button

The dark key stays quiet until its chevron moves. Pressure reduces the soft shadow and tightens a hairline highlight without adding a second transform.

```bash
npx motion-ui-skill add glass-minimal-button
```

```tsx
import { GlassMinimalButton } from "@/components/liquid-glass/glass-minimal-button";

<GlassMinimalButton>Next</GlassMinimalButton>
```

The [source API](../../references/craft/minimal-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
