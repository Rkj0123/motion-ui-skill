---
title: "Glass Facebook Post"
verb: "React"
category: "liquid-glass"
description: "The statistics rail stays legible while the post’s reaction, comment and share keys catch individual highlights."
documentation: "references/liquid-glass/glass-facebook-post.md"
license: "MIT"
---

# Glass Facebook Post

The statistics rail stays legible while the post’s reaction, comment and share keys catch individual highlights.

## Install

```sh
npx motion-ui-skill add glass-facebook-post
```

## Usage

```tsx
import { GlassFacebookPost, type GlassFacebookPostProps } from "@/components/liquid-glass/glass-facebook-post";

export function MediaPreview(props: GlassFacebookPostProps) {
  return <GlassFacebookPost {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Facebook Post](../craft/facebook-post.md).
