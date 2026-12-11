---
title: "Glass Expandable Control"
verb: "Unfold"
category: "liquid-glass"
license: "MIT"
---

# Glass Expandable Control

A compact glyph unfolds into its label; the companion chip still reveals a separate action. Opening either native control stretches its own glass body; its shorter endcaps rebuild around the expanded label.

```bash
npx motion-ui-skill add glass-expandable-control
```

```tsx
import { GlassExpandableControl } from "@/components/liquid-glass/glass-expandable-control";

<GlassExpandableControl icon={<span>+</span>} label="Add" />
```

The [source API](../../references/motion/expandable-control.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
