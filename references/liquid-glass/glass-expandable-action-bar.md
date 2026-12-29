---
title: "Glass Expandable Action Bar"
verb: "Expand"
category: "liquid-glass"
license: "MIT"
---

# Glass Expandable Action Bar

The original toolbar opens its icon labels on focus, mouse or tap. The rail’s bevel shortens as it expands; the actually highlighted action catches the brighter rim.

```bash
npx motion-ui-skill add glass-expandable-action-bar
```

```tsx
import { GlassExpandableActionBar } from "@/components/liquid-glass/glass-expandable-action-bar";

<GlassExpandableActionBar items={[{id:"save",label:"Save",icon:<span>+</span>}]} />
```

The [source API](../../references/blocks/expandable-action-bar.md) defines the input, variants and callbacks. The [native glass reference](./glass-button-group.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
