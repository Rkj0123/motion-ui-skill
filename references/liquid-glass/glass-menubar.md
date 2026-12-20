# Glass Menubar

Opening each menubar or submenu reveals a distinct frosted panel beneath its glass trigger, retaining Radix keyboard traversal and focus handoff.

Import `GlassMenubar` from `@/components/liquid-glass/glass-menubar`. It retains the [source component’s API](../motion/menubar.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-menubar.preview.tsx) includes the required composition.

Material reference: [`glass-menu`](./glass-menu.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
