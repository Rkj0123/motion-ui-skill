# Glass Halftone Pop

A beveled glass tile enlarges the pattern of Halftone Pop and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassHalftonePopBackground } from "@/components/liquid-glass/glass-halftone-pop-background";

<GlassHalftonePopBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassHalftonePopBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
