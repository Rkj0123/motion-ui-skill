---
title: "Glass Emoji Reaction"
verb: "Choose"
category: "liquid-glass"
license: "MIT"
---

# Glass Emoji Reaction

The tapback picker keeps its original menu, focus behavior and floating chosen emoji. Opening the picker reveals a separate refractive tray. The actual highlighted emoji gets the brightest cap.

```bash
npx motion-ui-skill add glass-emoji-reaction
```

```tsx
import { GlassEmojiReaction } from "@/components/liquid-glass/glass-emoji-reaction";

<GlassEmojiReaction />
```

The [source API](../../references/craft/emoji-reaction.md) defines the input, variants and callbacks. The [native glass reference](./glass-popover.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
