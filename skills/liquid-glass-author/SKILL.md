---
name: liquid-glass-author
description: Create or adapt React components for Motion UI’s liquid-glass collection using its existing glass materials, interaction physics, CSS fallbacks and catalogue conventions.
---

# Author a liquid-glass component

Start with the interaction. For an adaptation, open the original component and preview and list its inputs, visible states and transition triggers. Preserve what makes that component recognizable. Pick the published glass entry with the closest *job* from the [19-component field guide](references/collection.md). A status label and a promotional ticker both fit a pill, but their text needs to behave differently.

## Choose the surface

| The user needs to… | Start with | What the glass does |
| --- | --- | --- |
| Read content on a broad surface | `GlassCard` | Frost the backdrop and concentrate bending near the rim. Content stays on top. |
| Press one control or a related group | `GlassButton`, `GlassButtonGroup`, or their `GlassLayer` | The outline swells around the press. A tinted body takes its color from the host. |
| Follow a selection across the same track | `GlassLens` or the nearest control in `controls/` | One movable lens shows the selected position while the track stays put. |
| Follow a trigger into an overlay | `useGlassPopup`, its anchor and surface, plus the existing semantic primitive | Connect two real bounds. Stretch for a separate list, morph for a card over its trigger, grow for a continuous menu outline. |
| Read a changing value in place | A stationary `GlassLayer` and separately keyed DOM content | Keep the shell mounted across updates. Animate the change once and reserve space for the next label. |

**Give the new component one characteristic response.** Write it as a cause and a visible consequence. For example, pointer movement tilts a pane and shifts its rim highlight, or a status change rolls the symbol into view inside a stationary cap. The accent should follow the same event and timing. Reserve continuous movement for an ongoing state such as loading.

## Build the material

1. Compose an existing glass component when its shape and behavior fit. For a custom silhouette, give the host a real CSS background, foreground and radius and set `data-glass-host=""`. Put `GlassLayer` first, followed by content. The layer supplies its shared styles and marks the host ready after drawing. Leave the fallback visible on first paint and when the renderer is unavailable.
2. Use `material="clear"` for refraction of the surroundings. A backdrop with a visible boundary makes the bend easy to judge. Use `material="tinted"` with an authored host background when a stable fill carries meaning. Keep critical text, icons and focus indicators in the DOM; the glass can shade their surroundings without blurring the reading surface.
3. Start large reading panes at the `GlassCard` defaults, including its dark optics and CSS shadow. For more separation over a dense backdrop, compare `GlassDialog`'s stronger frost. Adjust tint for legibility, then frost for backdrop detail, then the rim for the silhouette. Verify both dark and light backgrounds before adding another reflection or outline.
4. Assign each transform to one owner. A pane with custom tilt can use a pointer target with stable bounds, a transformed child, and a glass surface with `swell={false}`. For a pressable button keep the built-in response. For a passive badge disable press and pull. If a genuinely moving background must be resampled, scope capture and enable `live` only while needed. For a moving pane over a still background, inspect `slack` and `followGlass` first. [Glass layer](../../components/liquid-glass/glass-layer.tsx) · [Card presets](../../components/liquid-glass/glass-card.tsx)

## Calibrate the glass against the original

Start the demo on a solid background. Add imagery only when it demonstrates a capability that a plain surface cannot show. For refraction, a few meter bars or record grooves crossing the glass often suffice.

Carry the material through the whole interaction, including the controls around the primary component. For a segmented selector, keep the labels planted and move one glass highlight between them. On a wrapped control the highlight should travel between rows as well as columns, reverse smoothly on a second choice and land immediately with reduced motion.

Place a recognizable edge across the silhouette in the preview. The groove of a record, a row of meter bars or a single letter works well: follow the same feature outside the glass, through the rim and into the center. If its path disappears beneath the surface, lower the face tint or frost until the bend reads, then restore foreground contrast locally. Keep this detail on the backdrop where the renderer can sample it. A gradient painted on top of the glass cannot demonstrate refraction.

Tie one optical change to the component’s input. On a tilting pane, the reflection can travel across the bevel as the normal changes. On a status change, pigment and the shape of the capsule can settle with the new value. Pass the committed state as `GlassLayer.pulse` to cue the change once. Use `swell={false}` for a stationary surface that responds with light. Keep content in a separate, readable layer. Check the material at rest as well as at peak motion: the edge should still describe the shape after the response ends.

## Make motion interruptible

Keep the semantic state and the visual spring separate. Update pointer targets with refs or motion values. Let one spring settle into the latest target after exit, cancel, or a rapid reversal. Save React state for discrete changes such as a confirmed value. Animate a label only when its key changes. For a changing host size, measure the content when it changes and notify the layer with `glass-measure` when applying new geometry. A permanently running capture loop is expensive even if the glass appears still.

Use the closest entry's spring or easing as the starting point. A dragged control should stay close to the pointer; an arriving pane can overshoot once. An exit can be shorter because its destination is already known. With reduced motion, show the final state, preserve the action, stop optional loops and skip decorative tilt. Test changing the preference while the surface is at rest and during a held gesture. A canceled pull requires a fresh pointer press. Guard mouse-only responses on touch and release listeners, timers and observers on teardown.

## Deliver the catalogue entry

Keep the maintained component under `components/liquid-glass/`, its preview under `components/previews/liquid-glass/`, and its reference under `references/liquid-glass/`. Export the public component and its props from the glass barrel. For a new standalone primitive, add its public spec to `LIQUID_GLASS_SPECS` in [the catalogue generator](../../scripts/recategorize.py). For an adaptation, record the original slug exactly once in its [category fragment](../../data/liquid-glass-lanes), link the maintained preview and guide, and let the generator publish the leaf export and transitive install closure. Keep the original route and any native glass API intact. A matching name alone is not a source mapping. Run `python3 scripts/recategorize.py --write` and `python3 scripts/build_docs.py` from the repository root. Check that the generated entry lists every transitive source import and package dependency. Import the leaf module in the preview and the usage example so each works on its own. [Preview and installation contract](../../references/component-preview-contract.md)

Exercise the primary transition, a rapid reversal or repeated update, and the resting state. Verify the new slug installs into an empty consumer, its preview renders with its declared props, the fallback contains readable content, and the original component still works. Check a 264px-wide container, light and dark foregrounds, keyboard/touch where actionable, reduced motion, and two instances with independent state. Use a live rendering and a frame trace when available to evaluate smoothness. When only source or terminal checks are allowed, report what they establish and leave perceived smoothness unmeasured.
