---
title: "Glass Add to Cart"
verb: "Bag"
category: "liquid-glass"
license: "MIT"
---

# Glass Add to Cart

The raised shopping key sinks while adding and returns with a check. Loading pulls the glass shadow inward; the added state releases it as the success check replaces the spinner.

```bash
npx motion-ui-skill add glass-add-to-cart-button
```

```tsx
import { GlassAddToCartButton } from "@/components/liquid-glass/glass-add-to-cart-button";

<GlassAddToCartButton />
```

The [source API](../../references/craft/add-to-cart-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
