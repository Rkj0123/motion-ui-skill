---
title: "Glass Linked In Post"
verb: "Discuss"
category: "liquid-glass"
description: "The linked content and its four social actions carry separate bevels, leaving the post text readable."
documentation: "references/liquid-glass/glass-linked-in-post.md"
license: "MIT"
---

# Glass Linked In Post

The linked content and its four social actions carry separate bevels, leaving the post text readable.

## Install

```sh
npx motion-ui-skill add glass-linked-in-post
```

## Usage

```tsx
import { GlassLinkedInPost, type GlassLinkedInPostProps } from "@/components/liquid-glass/glass-linked-in-post";

export function MediaPreview(props: GlassLinkedInPostProps) {
  return <GlassLinkedInPost {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Linked In Post](../craft/linked-in-post.md).
