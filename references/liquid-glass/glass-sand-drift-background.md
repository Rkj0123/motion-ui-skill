# Glass Sand Drift

A narrow glass cylinder bends the grain of Sand Drift and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassSandDriftBackground } from "@/components/liquid-glass/glass-sand-drift-background";

<GlassSandDriftBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassSandDriftBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
