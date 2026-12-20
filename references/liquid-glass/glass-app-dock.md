# Glass App Dock

Choosing an app changes the pressed tile’s glass depth while preserving the item-specific colors, tooltip and selection callback.

Import `GlassAppDock` from `@/components/liquid-glass/glass-app-dock`. It retains the [source component’s API](../craft/app-dock.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-app-dock.preview.tsx) includes the required composition.

Material reference: [`glass-tabs`](./glass-tabs.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
