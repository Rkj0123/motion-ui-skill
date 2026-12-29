# Glass Resizable panels

The separator grip hardens under drag and becomes a distinct restore tab when a neighboring panel collapses; keyboard resize uses the same geometry.

Import `GlassResizablePanels` from `@/components/liquid-glass/glass-resizable-panels`. It retains the [source component’s API](../motion/resizable-panels.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-resizable-panels.preview.tsx) includes the required composition.

Material reference: [`glass-slide-to-confirm`](./glass-slide-to-confirm.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
