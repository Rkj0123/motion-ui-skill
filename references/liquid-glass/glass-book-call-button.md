---
title: "Glass Book Call Button"
verb: "Grow"
category: "liquid-glass"
license: "MIT"
---

# Glass Book Call Button

The original green booking capsule expands across its dark CTA on hover and keyboard focus. The expanding capsule itself is glass: its rounded rest rim broadens into a shallow full-width bevel.

```bash
npx motion-ui-skill add glass-book-call-button
```

```tsx
import { GlassBookCallButton } from "@/components/liquid-glass/glass-book-call-button";

<GlassBookCallButton>Book a call</GlassBookCallButton>
```

The [source API](../../references/motion/book-call-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
