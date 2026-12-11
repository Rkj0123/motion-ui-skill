---
title: "Glass Haptic Pressable"
verb: "Impress"
category: "liquid-glass"
license: "MIT"
---

# Glass Haptic Pressable

A focusable, touch-first pressable keeps its semantic haptic selection and pointer-origin ripples. Contact starts the original vibration and ripple; the new contact brightens the edge around that same target.

```bash
npx motion-ui-skill add glass-haptic-pressable
```

```tsx
import { GlassHapticPressable } from "@/components/liquid-glass/glass-haptic-pressable";

<GlassHapticPressable className="rounded-xl p-3">Select</GlassHapticPressable>
```

The [source API](../../references/motion/haptic-pressable.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
