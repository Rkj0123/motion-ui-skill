# Motion UI

1253 animated React and Next.js components across 12 categories, built with Motion, WebGL2 Liquid Glass, and Tailwind CSS, MIT licensed. Copy the source, or run `npx motion-ui-skill`.

**Live site:** https://blacknest.dev/motion/

[![MIT License](https://img.shields.io/badge/license-MIT-blue)](./LICENSE) [![npm version](https://img.shields.io/npm/v/motion-ui-skill)](https://www.npmjs.com/package/motion-ui-skill) [![GitHub stars](https://img.shields.io/github/stars/Rkj0123/motion-ui-skill)](https://github.com/Rkj0123/motion-ui-skill) [![HOL Guard verified badge](https://hol.org/api/registry/badges/plugin?slug=rkj0123%2Fmotion-ui-skill&metric=release&format=svg)](https://hol.org/registry/plugins/rkj0123%2Fmotion-ui-skill)

If Motion UI helps your workflow, consider starring the repository on GitHub.

| Category | Count | What is in it |
| :--- | ---: | :--- |
| Liquid Glass | 636 | WebGL2-refracted liquid glass controls, overlays, surfaces, and page sweeps. |
| AI Agents | 28 | Conversational AI surfaces: messages, prompt composers, approvals, code blocks, diffs, and streaming activity. |
| Buttons & Actions | 83 | Tactile 3D keys, magnetic CTAs, hold/slide confirmations, button groups, and micro-action controls. |
| Inputs & Forms | 83 | Text fields, selects, comboboxes, sliders, switches, checkboxes, OTP inputs, date pickers, and forms. |
| Navigation & Overlays | 79 | Tabs, docks, sidebars, menus, dropdowns, popovers, dialogs, drawers, accordions, and page transitions. |
| Cards & Widgets | 70 | Interactive cards, iOS-inspired status widgets, clocks, passes, folders, badges, and profile surfaces. |
| Text & Numbers | 30 | Kinetic text reveals, morphs, scrambles, editorial typography, rolling counters, countdowns, and keycaps. |
| Feedback & Loaders | 50 | Loaders, skeletons, progress rings, toasts, alerts, banners, notifications, confetti, and status marks. |
| Data & Charts | 42 | Virtualized tables, area/line/bar/donut/treemap charts, heatmaps, timelines, gauges, and telemetry HUDs. |
| Backgrounds & Shaders | 42 | Ambient gradient washes, SVG/CSS patterns, WebGL shaders, liquid metal, starfields, and particle canvases. |
| Media, Mockups & Social | 52 | Device mockups, photo frames, polaroids, carousels, audio players, and social post/profile cards. |
| Page Blocks | 58 | Composable app and marketing blocks: heroes, kanban boards, calendars, pricing, auth flows, and dashboards. |

Every component is a `.tsx` file in this repository with a markdown guide
beside it. Nothing is fetched at runtime and there is no package to depend
on: you copy the files you want into your project and they are yours to edit.

## Install

### As a skill, for coding agents

```bash
npx motion-ui-skill
```

Detects the agent harness, copies the skill into place, and checks the
upstream version each time the skill activates.

Works with Claude Code, Cursor, Windsurf, Codex, Antigravity, OpenCode and
GitHub Copilot. For Codex:

```bash
npx skills add Rkj0123/motion-ui-skill --skill motion-ui --agent codex --copy -y
```

Or copy the repository into a harness that scans for skills:

```bash
git clone https://github.com/Rkj0123/motion-ui-skill.git .agents/skills/motion-ui
```

Update all installed skills (project and global):

```bash
npx motion-ui-skill update
```

### As components, in your project

```bash
npm install motion@^13.1.0 clsx tailwind-merge lucide-react
```

Then copy the components you need with the CLI:

```bash
npx motion-ui-skill list                    # every component
npx motion-ui-skill search "kanban"         # search by name or description
npx motion-ui-skill add spotlight-card --dest ./src
```

The installer copies the component, the utilities it imports, and prints the
`npm install` command for any dependency you are missing. Some components
require additional packages such as `@ui-sdk/core`, `@ui-sdk/react`,
`react-dom`, `shiki`, `lenis`, `matter-js`, `canvas-confetti`,
`next-themes`, `@tanstack/react-virtual` or `@paper-design/shaders-react`.
The catalogue lists the dependencies for every component.

### CLI options

| Flag | Effect |
| :--- | :--- |
| `--dest <dir>` | Target directory (default `./src`) |
| `--list` | List every component |
| `--category <name>` | Filter the listing by `liquid-glass`, `agents`, `buttons`, `inputs`, `navigation`, `cards`, `typography`, `feedback`, `data`, `backgrounds`, `media`, `blocks` |
| `--search <term>` | Search names, verbs, categories, and descriptions |
| `--info` | Show a component's files and dependencies |
| `--with-previews` | Also copy the preview and demo files |
| `--style <preset>` | Also copy the shared style tokens (`minimal`, `origin`, `enterprise`, `glow`, `ios`, `brutalist`) |
| `--list-styles` | List the style presets |

Six presets share one set of token names: `minimal`, `origin`, `enterprise`, `glow`, `ios`, and `brutalist`. `--style` copies [`lib/styles.ts`](./lib/styles.ts). It does not rewrite class names. The token matrix is in [`references/guides/style-presets.md`](./references/guides/style-presets.md).

## Using a component

Components import from `@/components/...` and `@/lib/...`, so the alias has
to point at your project root:

```ts
// vite.config.ts
export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "./") } },
})
```

They are styled with Tailwind colour tokens: `background`, `foreground`,
`card`, `muted`, `primary`, `border` and `ring`. Define them once in your
global stylesheet. The minimal preset in
[`lib/styles.ts`](./lib/styles.ts) is a working set of values.

```tsx
import { TiltCard } from "@/components/motion/tilt-card";

export function Example() {
  return (
    <TiltCard className="w-[280px] border border-border bg-card p-8">
      <h3 className="text-2xl font-semibold text-foreground">Tilt me</h3>
    </TiltCard>
  );
}
```

Every component honours `prefers-reduced-motion` and drops hover-only
transforms on touch devices. Shared springs and curves live in [`lib/ease.ts`](./lib/ease.ts).

## Catalogue

The full component list is in [SKILL.md](./SKILL.md#component-catalog-1253-components) and [catalog.json](./catalog.json). `catalog.json` holds the same entries in machine-readable form, including every component's file list, dependencies and guide path.

The [liquid-glass authoring skill](./skills/liquid-glass-author/SKILL.md) explains how to extend the collection.

Design and motion guides are in [`references/guides/`](./references/guides/).

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Pull request authors must star this repository to pass the `Repository Star Requirement` check before merge (automation accounts exempt). Read [the component and preview contract](references/component-preview-contract.md) before adding a catalogue entry.

## License

[MIT](./LICENSE) (see [`THIRD_PARTY_LICENSES.md`](./THIRD_PARTY_LICENSES.md) for vendored Liquid Glass attribution)
