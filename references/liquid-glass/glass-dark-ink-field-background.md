# Glass Dark Ink Field

A round glass lens gathers the surrounding color of Dark Ink Field and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassDarkInkFieldBackground } from "@/components/liquid-glass/glass-dark-ink-field-background";

<GlassDarkInkFieldBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassDarkInkFieldBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
