---
title: "Glass Reactions"
verb: "React"
category: "liquid-glass"
license: "MIT"
---

# Glass Reactions

Reaction chips keep their rolling counts and original keyboard-accessible picker. Pressing a reaction colors that chip’s glass as its count rolls; opening the picker gives the add control its own violet cap.

```bash
npx motion-ui-skill add glass-reactions
```

```tsx
import { GlassReactions } from "@/components/liquid-glass/glass-reactions";

<GlassReactions />
```

The [source API](../../references/motion/reactions.md) defines the input, variants and callbacks. The [native glass reference](./glass-button-group.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
