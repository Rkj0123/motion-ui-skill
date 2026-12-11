# Glass Tropical Tide

A round glass lens gathers the surrounding color of Tropical Tide and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassTropicalTideBackground } from "@/components/liquid-glass/glass-tropical-tide-background";

<GlassTropicalTideBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassTropicalTideBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
