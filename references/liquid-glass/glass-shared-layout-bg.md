# Glass Shared Layout Background

Moving focus or hover between siblings transports the same layout highlight, now a shallow glass lens clipped to the active row.

Import `GlassSharedLayoutBg` from `@/components/liquid-glass/glass-shared-layout-bg`. It retains the [source component’s API](../motion/shared-layout-bg.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-shared-layout-bg.preview.tsx) includes the required composition.

Material reference: [`glass-tabs`](./glass-tabs.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
