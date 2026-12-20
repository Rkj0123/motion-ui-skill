---
title: "Glass Instagram Post"
verb: "React"
category: "liquid-glass"
description: "Each social action catches a press glint within the post’s glass enclosure."
documentation: "references/liquid-glass/glass-instagram-post.md"
license: "MIT"
---

# Glass Instagram Post

Each social action catches a press glint within the post’s glass enclosure.

## Install

```sh
npx motion-ui-skill add glass-instagram-post
```

## Usage

```tsx
import { GlassInstagramPost, type GlassInstagramPostProps } from "@/components/liquid-glass/glass-instagram-post";

export function MediaPreview(props: GlassInstagramPostProps) {
  return <GlassInstagramPost {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Instagram Post](../craft/instagram-post.md).
