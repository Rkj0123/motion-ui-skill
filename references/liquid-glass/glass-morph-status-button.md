---
title: "Glass Morph Status Button"
verb: "Resolve"
category: "liquid-glass"
license: "MIT"
---

# Glass Morph Status Button

A single key still follows an async result through idle, loading, success or error. Pending sinks the bevel; the actual resolution colors the existing glass green or red without remounting its face.

```bash
npx motion-ui-skill add glass-morph-status-button
```

```tsx
import { GlassMorphStatusButton } from "@/components/liquid-glass/glass-morph-status-button";

<GlassMorphStatusButton onClick={() => new Promise<void>(resolve => setTimeout(resolve, 500))} />
```

The [source API](../../references/craft/morph-status-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
