---
title: "Glass Twitter Profile"
verb: "Follow"
category: "liquid-glass"
description: "The cover and avatar have separate polished edges, and pressing Follow depresses the key bevel."
documentation: "references/liquid-glass/glass-twitter-profile.md"
license: "MIT"
---

# Glass Twitter Profile

The cover and avatar have separate polished edges, and pressing Follow depresses the key bevel.

## Install

```sh
npx motion-ui-skill add glass-twitter-profile
```

## Usage

```tsx
import { GlassTwitterProfile, type GlassTwitterProfileProps } from "@/components/liquid-glass/glass-twitter-profile";

export function MediaPreview(props: GlassTwitterProfileProps) {
  return <GlassTwitterProfile {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Twitter Profile](../craft/twitter-profile.md).
