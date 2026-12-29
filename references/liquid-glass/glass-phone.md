---
title: "Glass Apple iPhone"
verb: "Frame"
category: "liquid-glass"
description: "The cover glass follows the phone screen through full and cropped views, including its camera island."
documentation: "references/liquid-glass/glass-phone.md"
license: "MIT"
---

# Glass Apple iPhone

The cover glass follows the phone screen through full and cropped views, including its camera island.

## Install

```sh
npx motion-ui-skill add glass-phone
```

## Usage

```tsx
import { GlassPhone, type GlassPhoneProps } from "@/components/liquid-glass/glass-phone";

export function MediaPreview(props: GlassPhoneProps) {
  return <GlassPhone {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Apple iPhone](../craft/phone.md).
