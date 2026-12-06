---
title: "Glass Switch"
verb: "Flip"
description: "An on/off toggle whose frosted knob swells into a clear glass lens as it travels or flicks across the track."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-switch.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# Switch (Flip)

> An on/off toggle whose knob swells into a clear lens while crossing the track.

## Install

```bash
npx motion-ui-skill add glass-switch
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Instant binary settings that take effect immediately: Notifications, Wi-Fi, Focus mode.

## Not for

- Choices submitted later with a form: use `Checkbox`.
- More than two options: use `GlassTabs`.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Switch } from "@/components/liquid-glass/controls/Switch";

export function GlassSwitchExample() {
  const [on, setOn] = useState(true);
  return (
    <Switch
      label="Notifications"
      description="Banners and sounds"
      checked={on}
      onChange={setOn}
    />
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `checked` | `boolean` | `false` | Controlled checked state. |
| `onChange` | `(checked: boolean) => void` | — | Fired when the toggle state changes. |
| `label` | `string` | `'Notifications'` | Label beside the switch (`""` omits it). |
| `description` | `string` | — | Secondary muted line under the label. |
| `name` | `string` | — | Form submission field name. |
| `labelSide` | `'left' \| 'right'` | `'right'` | Side of the switch where the label sits. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Track height: 22, 28, or 36 px. |
| `color` | `string` | `'#3291FF'` | Active track colour (hex, `rgb()`, or named colour). |
| `theme` | `'light' \| 'dark'` | — | Overrides inherited page theme. |
| `disabled` | `boolean` | `false` | Dims the control and blocks interaction. |
| `lensScale` | `number` | `1.55` | Pressed lens size relative to the resting knob. |
| `refraction` / `knobBounce` | `number` | `26` / `0.3` | Lens refraction strength and knob overshoot. |

## Accessibility

- Renders `<button role="switch">` with `aria-checked`, Space/Enter toggling, and pointer flick support.
- Associated `<label>` focuses and toggles the switch; jumps directly without springs under `prefers-reduced-motion`.
