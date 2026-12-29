---
title: "Glass Twitter Post"
verb: "Reply"
category: "liquid-glass"
description: "The action row gains a fine glass rail and each native action compresses its own bevel on press."
documentation: "references/liquid-glass/glass-twitter-post.md"
license: "MIT"
---

# Glass Twitter Post

The action row gains a fine glass rail and each native action compresses its own bevel on press.

## Install

```sh
npx motion-ui-skill add glass-twitter-post
```

## Usage

```tsx
import { GlassTwitterPost, type GlassTwitterPostProps } from "@/components/liquid-glass/glass-twitter-post";

export function MediaPreview(props: GlassTwitterPostProps) {
  return <GlassTwitterPost {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Twitter Post](../craft/twitter-post.md).
