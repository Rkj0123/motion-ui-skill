# Glass Terrazzo Fragment

A beveled glass tile enlarges the pattern of Terrazzo Fragment and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassTerrazzoFragmentBackground } from "@/components/liquid-glass/glass-terrazzo-fragment-background";

<GlassTerrazzoFragmentBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassTerrazzoFragmentBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
