# Glass Focus Mode

Entering focus changes only the chosen card’s glass depth while its neighbors dim; Escape restores the original grid.

Import `GlassFocusMode` from `@/components/liquid-glass/glass-focus-mode`. It retains the [source component’s API](../craft/focus-mode.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-focus-mode.preview.tsx) includes the required composition.

Material reference: [`glass-card`](./glass-card.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
