---
title: "Glass Tabs"
verb: "Travel"
description: "A segmented control whose active selection travels across options as a magnifying liquid glass lens."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-tabs.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassTabs (Travel)

> A segmented control whose selection travels as a magnifying glass lens.

## Install

```bash
npx motion-ui-skill add glass-tabs
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Switching a view, filter, or time range in place (Day / Week / Month, List / Grid).
- Two to five short options with text, icons, or both.

## Not for

- Route navigation between pages: use links.
- Long lists of choices: use `GlassSelect`.

## Usage

```tsx
"use client";

import { useState } from "react";
import { GlassTabs } from "@/components/liquid-glass";

export function GlassTabsExample() {
  const [range, setRange] = useState("week");
  return (
    <GlassTabs
      aria-label="Range"
      value={range}
      onValueChange={setRange}
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `options` | `readonly GlassTabOption<T>[]` | — | Segments: `{ value, label, icon?, 'aria-label'? }`. |
| `value` | `T \| null` | — | Currently selected value (controlled). |
| `onValueChange` | `(value: T) => void` | — | Callback fired when the selection changes. |
| `aria-label` | `string` | — | Required accessible name for the radiogroup. |
| `name` | `string` | — | Submits the selected value with a surrounding form. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Segment height: 28, 32, or 40 px. |
| `highlightClassName` | `string` | `'bg-white dark:bg-neutral-700'` | Classes for the resting pill and lens colour. |
| `className` | `string` | — | Additional classes for the outer track container. |

## Accessibility

- Implements the WAI-ARIA radiogroup pattern with a single tab stop and arrow-key navigation.
- Icon-only segments must include an `aria-label` on the option object.
- Falls back to an instant highlight switch under `prefers-reduced-motion`.
