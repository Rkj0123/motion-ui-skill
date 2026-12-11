# Glass Command Menu

Filtering the command palette changes its frosted search surface and places a separate lens under the currently highlighted result.

Import `GlassCommandMenu` from `@/components/liquid-glass/glass-command-menu`. It retains the [source component’s API](../motion/command-menu.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-command-menu.preview.tsx) includes the required composition.

Material reference: [`glass-search`](./glass-search.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
