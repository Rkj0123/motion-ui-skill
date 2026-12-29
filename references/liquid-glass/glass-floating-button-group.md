---
title: "Glass Floating button group"
verb: "Hover"
category: "liquid-glass"
license: "MIT"
---

# Glass Floating button group

The original floating actions, separators and tooltip triggers remain distinct in their tray. Focus or hover transfers the bright cap between actions as the native shared highlight moves.

```bash
npx motion-ui-skill add glass-floating-button-group
```

```tsx
import { GlassFloatingButtonGroup } from "@/components/liquid-glass/glass-floating-button-group";

<GlassFloatingButtonGroup label="Tools" items={[{id:"add",label:"Add"}]} />
```

The [source API](../../references/motion/floating-button-group.md) defines the input, variants and callbacks. The [native glass reference](./glass-button-group.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
