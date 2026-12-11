---
title: "Glass Overflow Actions"
verb: "Overflow"
category: "liquid-glass"
license: "MIT"
---

# Glass Overflow Actions

Primary actions keep their own caps when the rail makes room for overflow options. Opening the disclosure firms its endcap and gives the newly reachable controls a light green cast.

```bash
npx motion-ui-skill add glass-overflow-actions
```

```tsx
import { GlassOverflowActions } from "@/components/liquid-glass/glass-overflow-actions";

<GlassOverflowActions primaryItems={[]} overflowItems={[]} />
```

The [source API](../../references/blocks/overflow-actions.md) defines the input, variants and callbacks. The [native glass reference](./glass-button-group.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
