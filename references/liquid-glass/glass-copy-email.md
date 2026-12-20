---
title: "Glass Copy Email Button"
verb: "Ink"
category: "liquid-glass"
license: "MIT"
---

# Glass Copy Email Button

The address keeps its envelope, hover hint and clipboard confirmation. A successful copy warms the bevel while the source swaps its envelope for a check and updates its hint.

```bash
npx motion-ui-skill add glass-copy-email
```

```tsx
import { GlassCopyEmail } from "@/components/liquid-glass/glass-copy-email";

<GlassCopyEmail email="studio@example.com" />
```

The [source API](../../references/craft/copy-email.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
