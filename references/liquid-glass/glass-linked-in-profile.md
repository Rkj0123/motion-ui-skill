---
title: "Glass Linked In Profile"
verb: "Connect"
category: "liquid-glass"
description: "The avatar carries a rounded crystal rim and both profile actions respond to pointer pressure."
documentation: "references/liquid-glass/glass-linked-in-profile.md"
license: "MIT"
---

# Glass Linked In Profile

The avatar carries a rounded crystal rim and both profile actions respond to pointer pressure.

## Install

```sh
npx motion-ui-skill add glass-linked-in-profile
```

## Usage

```tsx
import { GlassLinkedInProfile, type GlassLinkedInProfileProps } from "@/components/liquid-glass/glass-linked-in-profile";

export function MediaPreview(props: GlassLinkedInProfileProps) {
  return <GlassLinkedInProfile {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Linked In Profile](../craft/linked-in-profile.md).
