---
title: "Glass Threads Post"
verb: "React"
category: "liquid-glass"
description: "Liking the post changes pigment on its reaction key while the photo retains its clear beveled edge."
documentation: "references/liquid-glass/glass-threads-post.md"
license: "MIT"
---

# Glass Threads Post

Liking the post changes pigment on its reaction key while the photo retains its clear beveled edge.

## Install

```sh
npx motion-ui-skill add glass-threads-post
```

## Usage

```tsx
import { GlassThreadsPost, type GlassThreadsPostProps } from "@/components/liquid-glass/glass-threads-post";

export function MediaPreview(props: GlassThreadsPostProps) {
  return <GlassThreadsPost {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Threads Post](../craft/threads-post.md).
