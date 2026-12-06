---
title: "Glass Select"
verb: "Stretch"
description: "A select whose glass list swells out of its trigger on a stretching neck that snaps open and closes in reverse."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-select.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassSelect (Stretch)

> Picking one option from a list that stretches out of its button as one body of glass.

## Install

```bash
npx motion-ui-skill add glass-select
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Choosing one option from a short list that stays tucked away until opened.
- Form fields that submit a selected value under `name`.

## Not for

- Two to five options that fit side by side: use `GlassTabs`.
- An on/off setting: use `Switch`.
- Dense multi-select forms full of selects: reserve the stretching neck for one focal picker.

## Usage

```tsx
"use client";

import { useState } from "react";
import { GlassSelect } from "@/components/liquid-glass/glass-select";

export function GlassSelectExample() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <GlassSelect
      label="Delivery"
      placeholder="Choose a speed"
      value={value}
      onValueChange={setValue}
      options={[
        { value: "standard", label: "Standard" },
        { value: "express", label: "Express" },
      ]}
    />
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `label` | `ReactNode` | — | Accessible and visible field label. |
| `options` | `GlassSelectOption[]` | — | Array of `{ value: string; label: ReactNode; disabled?: boolean }`. |
| `value` | `string \| null` | — | Controlled selected value (`null` for unselected). |
| `defaultValue` | `string \| null` | — | Initial value for uncontrolled usage. |
| `onValueChange` | `(value: string \| null) => void` | — | Called when the selection changes. |
| `placeholder` | `string` | — | Trigger text shown when nothing is selected. |
| `disabled` | `boolean` | `false` | Disables the select control. |
| `name` | `string` | — | Form field name for submission. |
| `tempo` | `'default' \| 'quick'` | `'default'` | Opening/closing timing (`quick` opens in 250 ms, closes in 200 ms). |
| `className` | `string` | — | Classes for the outer field wrapper (`w-64` by default). |

## Accessibility

- Uses the WAI-ARIA `combobox` + `listbox` pattern labelled by `label`.
- Supports arrow keys, Home/End, typeahead search, Enter selection, and Escape focus return.
- Degrades to a plain frosted list without WebGL2 and opens immediately under `prefers-reduced-motion`.
