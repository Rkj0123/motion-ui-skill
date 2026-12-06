---
title: "Glass Search"
verb: "Find"
description: "A multi-layer glass search field whose sources bud off as droplets while idle and stream results as they resolve."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-search.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassSearch (Find)

> A search field that looks in several layers at once and grows down into its results as one body of glass.

## Install

```bash
npx motion-ui-skill add glass-search
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Searching across multiple source layers (Apps, Files, People, Actions) from one input.
- Inline command palettes where async and local sources answer at different speeds.

## Not for

- Picking a fixed form option: use `GlassSelect`.
- A static action list: use `GlassMenu` or `GlassDropdownMenu`.
- Filtering a single uniform list where layered sources are unnecessary.

## Usage

```tsx
"use client";

import { Folder, LayoutGrid } from "lucide-react";
import { GlassSearch } from "@/components/liquid-glass/glass-search";

export function GlassSearchExample() {
  return (
    <GlassSearch
      label="Search"
      placeholder="Search"
      layers={[
        {
          value: "apps",
          label: "Apps",
          icon: <LayoutGrid />,
          items: [{ value: "notes", label: "Notes" }],
        },
        {
          value: "files",
          label: "Files",
          icon: <Folder />,
          items: [{ value: "roadmap", label: "Roadmap.md" }],
        },
      ]}
    />
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `layers` | `GlassSearchLayer[]` | — | Search sources: `{ value, label, icon, items?, search? }`. |
| `label` | `string` | — | Required accessible name for the search input. |
| `placeholder` | `string` | — | Resting placeholder text (scrolls as marquee if wider than field). |
| `onAction` | `(item, layer) => unknown` | — | Fired on Enter or click; awaiting a Promise keeps item pending before clearing. |
| `onQueryChange` | `(query: string) => void` | — | Fired whenever the search query updates. |
| `defaultLayer` | `string \| null` | `null` | Initial scoped layer (`null` searches all layers). |
| `onLayerChange` | `(layer: string \| null) => void` | — | Fired when a layer droplet or filter chip is toggled. |
| `layersAfter` | `number` | `2000` | Delay in ms before idle focus/hover buds layer droplets off the end. |
| `arrive` | `boolean` | `false` | Plays arrival entrance animation on mount for summoned palettes. |
| `empty` | `ReactNode` | `'No results'` | Empty state content when no items match. |
| `limit` | `number` | `50` | Maximum number of results displayed at once. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Glass surface style. |
| `tint` / `blur` | `number` | `0.74` / `3.5` | Clear glass tint opacity and backdrop blur radius. |
| `tempo` | `'default' \| 'quick'` | `'default'` | List growth speed (`quick` opens in 250 ms, closes in 200 ms). |
| `className` | `string` | — | Width classes (`w-full max-w-md`, etc.). |

## Accessibility

- Uses UI SDK's `Command` `combobox` + `listbox` pattern with live result-count announcements.
- Tab / Right arrow accepts inline completion; Escape clears query then layer scope; Backspace on empty input exits scoped layer.
- Layer droplets leave tab order while melted in and appear immediately under `prefers-reduced-motion`.
