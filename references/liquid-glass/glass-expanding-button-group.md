---
title: "Glass Expanding button group"
verb: "Widen"
category: "liquid-glass"
license: "MIT"
---

# Glass Expanding button group

Each original icon key can widen to show its label and settle into an action confirmation. Its width spring stretches one cap; completion turns that cap green without moving neighbors independently.

```bash
npx motion-ui-skill add glass-expanding-button-group
```

```tsx
import { GlassExpandingButtonGroup } from "@/components/liquid-glass/glass-expanding-button-group";

<GlassExpandingButtonGroup items={[{id:"save",label:"Save",icon:<span>+</span>}]} />
```

The [source API](../../references/motion/expanding-button-group.md) defines the input, variants and callbacks. The [native glass reference](./glass-button-group.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
