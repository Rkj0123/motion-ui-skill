---
title: "Glass Profile Card"
verb: "Connect"
category: "liquid-glass"
description: "The inset profile emblem catches light and the native action and website controls each receive a pressure bevel."
documentation: "references/liquid-glass/glass-profile-card.md"
license: "MIT"
---

# Glass Profile Card

The inset profile emblem catches light and the native action and website controls each receive a pressure bevel.

## Install

```sh
npx motion-ui-skill add glass-profile-card
```

## Usage

```tsx
import { GlassProfileCard, type GlassProfileCardProps } from "@/components/liquid-glass/glass-profile-card";

export function MediaPreview(props: GlassProfileCardProps) {
  return <GlassProfileCard {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Profile Card](../motion/profile-card.md).
