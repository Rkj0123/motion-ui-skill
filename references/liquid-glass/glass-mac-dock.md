# Glass Home

Hovering or keyboard-focusing a dock item lifts its individual glass tile. The underlying shelf is a separate, shallower pane.

Import `GlassMacDock` from `@/components/liquid-glass/glass-mac-dock`. It retains the [source component’s API](../craft/mac-dock.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-mac-dock.preview.tsx) includes the required composition.

Material reference: [`glass-button`](./glass-button.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
