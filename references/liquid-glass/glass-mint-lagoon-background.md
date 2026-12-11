# Glass Mint Lagoon

A round glass lens gathers the surrounding color of Mint Lagoon and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassMintLagoonBackground } from "@/components/liquid-glass/glass-mint-lagoon-background";

<GlassMintLagoonBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassMintLagoonBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
