---
title: "Glass Like Button"
verb: "Like"
description: "Press a glass heart counter to release a short spray of beads and fill the capsule rose."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-like-button.md"
license: "MIT"
---

# Glass Like Button

Press a glass heart counter to release a short spray of beads and fill the capsule rose.

## Install

```bash
npx motion-ui-skill add glass-like-button
```

## Usage

```tsx
import { GlassLikeButton } from "@/components/liquid-glass/glass-like-button";

export function Example() {
  return <GlassLikeButton count={128} />;
}
```

Set `count` for the starting tally (default 128) and `defaultLiked` for the initial state. The default accessible labels are `Like` and `Liked`; change them with `label` and `likedLabel`. The component forwards the button ref and native attributes, including `disabled`. Reduced motion suppresses the burst and the heart scale.
