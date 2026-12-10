---
title: "Glass Animated Badge"
verb: "Shift"
description: "A refracting capsule with native status text, a status-colored body and a spring response on each state change."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-animated-badge.md"
license: "MIT"
---

# Glass Animated Badge

Use this capsule for a status that changes in place. Each status tints the whole beveled lens. On a state change the mounted glass swells once, its contents follow the same spring, and the new label rolls into place. A loading indicator spins for ongoing work. Reduced motion shows each new state immediately.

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
| `pulse` | Enabled for loading | Adds an ongoing soft glint at the lower rim when motion is enabled. The brief material response to a status change is independent. |
| `contentKey` | String or numeric label, otherwise status | Supply a stable key to animate a change in arbitrary React content. |
| `className` | Optional | Customizes the host. Native span and Motion props pass through. |

Use ordinary text to convey the state alongside the color. Add `role="status"` when a change should be announced. A CSS frost remains visible while the refracted layer starts or when WebGL2 is unavailable.
