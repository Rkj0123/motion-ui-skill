---
title: "Glass Drag to Confirm"
verb: "Drag"
category: "liquid-glass"
license: "MIT"
---

# Glass Drag to Confirm

The thumb, threshold and keyboard alternative continue using the native confirmation flow. The thumb’s lens deepens while under pressure; the actual confirmed state gives the resting cap a green tint.

```bash
npx motion-ui-skill add glass-drag-to-confirm
```

```tsx
import { GlassDragToConfirm } from "@/components/liquid-glass/glass-drag-to-confirm";

<GlassDragToConfirm label="Confirm" />
```

The [source API](../../references/craft/drag-to-confirm.md) defines the input, variants and callbacks. The [native glass reference](./glass-slide-to-confirm.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
