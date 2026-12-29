---
title: "Glass Testimonial"
verb: "Read"
category: "liquid-glass"
description: "The quote stays behind a polished face while navigation keys carry the change from one reviewer to the next."
documentation: "references/liquid-glass/glass-testimonial.md"
license: "MIT"
---

# Glass Testimonial

The quote stays behind a polished face while navigation keys carry the change from one reviewer to the next.

## Install

```sh
npx motion-ui-skill add glass-testimonial
```

## Usage

```tsx
import { GlassTestimonial, type GlassTestimonialProps } from "@/components/liquid-glass/glass-testimonial";

export function MediaPreview(props: GlassTestimonialProps) {
  return <GlassTestimonial {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Testimonial](../craft/testimonial.md).
