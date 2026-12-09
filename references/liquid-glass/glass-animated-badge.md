---
title: "Glass Animated Badge"
verb: "Shift"
description: "A refracting capsule with native status text, a colored indicator and keyed content changes."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-animated-badge.md"
license: "MIT"
---

# Glass Animated Badge

Use this capsule for a status that changes in place. Its glass stays mounted while its indicator and label roll into view. A loading indicator spins for ongoing work. Reduced motion shows each new state immediately.

## Install

```bash
npx motion-ui-skill add glass-animated-badge
```

## Usage

```tsx
import { GlassAnimatedBadge } from "@/components/liquid-glass/glass-animated-badge";

export function SaveStatus({ saving }: { saving: boolean }) {
  return (
    <GlassAnimatedBadge status={saving ? "loading" : "success"} role="status">
      {saving ? "Saving" : "Saved"}
    </GlassAnimatedBadge>
  );
}
```

| Prop | Default | Behavior |
| --- | --- | --- |
| `status` | `"neutral"` | Selects the indicator. Accepts `neutral`, `info`, `success`, `warning`, `danger` and `loading`. |
| `size` | `"md"` | Choose `sm` for a compact label or `md` for the standard capsule. |
| `children` | Optional | Visible label. Supply an accessible name when using the indicator alone. |
| `icon`, `showIcon` | Status icon, `true` | Supply a custom indicator or hide it. |
| `pulse` | Enabled for loading | Adds a soft pulse beneath the label while motion is enabled. |
| `contentKey` | String or numeric label, otherwise status | Supply a stable key to animate a change in arbitrary React content. |
| `className` | Optional | Customizes the host. Native span and Motion props pass through. |

Use ordinary text to convey the state alongside the color. Add `role="status"` when a change should be announced. A CSS frost remains visible while the refracted layer starts or when WebGL2 is unavailable.
