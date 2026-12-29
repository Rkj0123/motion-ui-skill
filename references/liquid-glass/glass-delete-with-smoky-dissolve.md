---
title: "Glass Delete with Smoky Dissolve"
verb: "Dissolve"
category: "liquid-glass"
license: "MIT"
---

# Glass Delete with Smoky Dissolve

The source still dissolves its target into smoke rather than merely fading its trigger. Starting deletion heats the trigger rim as the original particle sequence consumes the target.

```bash
npx motion-ui-skill add glass-delete-with-smoky-dissolve
```

```tsx
import { GlassDeleteWithSmokyDissolve } from "@/components/liquid-glass/glass-delete-with-smoky-dissolve";

<GlassDeleteWithSmokyDissolve>Disposable note</GlassDeleteWithSmokyDissolve>
```

The [source API](../../references/motion/delete-with-smoky-dissolve.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
