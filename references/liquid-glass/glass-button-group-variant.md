---
title: "Glass Button group"
verb: "Join"
category: "liquid-glass"
license: "MIT"
---

# Glass Button group

The source group keeps its connected actions, orientation, shared highlight and optional overflow menu. Any pressed segment narrows the single surrounding bevel, while focus and hover move the original indicator.

```bash
npx motion-ui-skill add glass-button-group-variant
```

```tsx
import { GlassButtonGroupVariant } from "@/components/liquid-glass/glass-button-group-variant";

<GlassButtonGroupVariant label="Actions" items={[{id:"save",label:"Save"}]} />
```

The [source API](../../references/motion/button-group.md) defines the input, variants and callbacks. The [native glass reference](./glass-button-group.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
