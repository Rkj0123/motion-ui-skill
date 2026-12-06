---
title: "Glass Checkbox"
verb: "Tick"
description: "A checkbox beneath a clear liquid glass cap that bends the recessed well and animated checkmark below."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-checkbox.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# Checkbox (Tick)

> A checkbox under a cap of clear glass: the box and its mark are always seen through the lens.

## Install

```bash
npx motion-ui-skill add glass-checkbox
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Selecting any number of items in a list or form.
- Explicit agreements submitted with a form.

## Not for

- Immediate on/off settings: use `Switch`.
- Mutually exclusive choices: use `GlassTabs`.

## Usage

```tsx
"use client";

import { useState } from "react";
import { Checkbox } from "@/components/liquid-glass/controls/Checkbox";

export function GlassCheckboxExample() {
  const [checked, setChecked] = useState(true);
  return (
    <Checkbox
      label="Remember this device"
      checked={checked}
      onChange={setChecked}
    />
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `checked` | `boolean` | `true` | Controlled checked state. |
| `onChange` | `(checked: boolean) => void` | — | Fired when checked state toggles. |
| `label` | `string` | `'Remember this device'` | Label beside the checkbox (`""` omits it). |
| `description` | `string` | — | Secondary muted line under the label. |
| `name` | `string` | — | Form submission field name. |
| `shape` | `'rounded' \| 'circle'` | `'rounded'` | Rounded square or circular cap geometry. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Box dimensions: 18, 22, or 28 px. |
| `color` | `string` | `'#3291FF'` | Checked fill colour (hex, `rgb()`, or named colour). |
| `theme` | `'light' \| 'dark'` | — | Overrides inherited page theme. |
| `disabled` | `boolean` | `false` | Dims the control and blocks interaction. |
| `swell` | `number` | `1.18` | Scale multiplier of the glass cap while pressed. |

## Accessibility

- Renders `<button role="checkbox">` with `aria-checked` and Space toggling.
- Real `<label>` association and reduced-motion instant state transitions.
