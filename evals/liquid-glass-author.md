# Liquid-glass authoring trials

Give the author the skill, the existing source catalogue and one brief at a time. Use the implementation, its installed copy and the working preview as evidence. Each trial passes when every criterion holds. Record unavailable visual or hardware checks separately.

| Brief | Evidence required |
| --- | --- |
| Adapt Tilt Card for a reading surface over a patterned backdrop. | Across one identifiable backdrop edge, the rim bends the detail while the center stays readable. Fine-pointer position drives tilt and optional glare. Leaving returns the surface to rest. Coarse pointers and reduced motion can read the same content. |
| Adapt Animated Badge for a changing status. | A single glass host survives status changes. A change alters the optical body as the new label arrives. Test the selector by choosing a neighboring state, jumping diagonally, then reversing before the lens settles. The same lens should carry the selection through each move. Each of the six statuses has a distinguishable label or icon. Sizes and icon overrides work. Repeated updates leave the latest value visible. Reduced motion shows the same information without a loop. |
| Design an original glass component for selecting a playback speed. | The author chooses a comparator from the field guide, identifies what moves and what stays fixed, preserves keyboard selection and specifies how the current value remains visible without WebGL2. Any novel optical response has a trigger and a resting state. |

For implemented trials, verify an isolated component installation and load its declared preview through the normal catalogue. For a rendered visual assessment, inspect a detailed backdrop, inspect text at the narrowest supported width and capture a frame trace during rapid changes. Only report frame times from a trace.

## Catalogue adoption

Review a sample from each original category, including all compound and shader
entries already flagged by a smoke test. Begin with the installed leaf and its
preview. Activate each meaningful control, reverse its transition, and compare
the still and moving glass states against the named material reference in the
adaptation manifest. Check a narrow container, keyboard and touch where relevant,
and reduced motion. A preview passes when it preserves the original action and
the glass response remains visible through the interaction. Record each sampled
slug and the state exercised so later runs can reproduce the review.

Run the catalogue coverage and clean-consumer install checks across every source
entry in addition to this design review.

### State feedback on stationary glass

In a data panel or progress label, set `swell={false}` and pass the committed state to `pulse`. The resting surface has no flash. A state change cues its light while the bounds and text stay fixed. Change state again during the first cue and confirm that the same surface responds. Reduced motion suppresses the flash, and a disabled control stays still. Test this separately from the pointer press on a swell-enabled button.

### Change motion preference mid-interaction

Let a hover swell settle, then enable reduced motion without moving the pointer. The next frame restores the resting geometry. Enable reduced motion while a pointer holds and pulls the glass, then restore normal motion before lifting. The old pull stays canceled. The next pointer press can start a new pull.
