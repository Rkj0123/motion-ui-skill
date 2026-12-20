---
title: "Glass Discord Chat"
verb: "Send"
category: "liquid-glass"
description: "Typing tints the send lens. Submitting the draft clears the lens and adds the message to the glass scroll area."
documentation: "references/liquid-glass/glass-discord-chat.md"
license: "MIT"
---

# Glass Discord Chat

Typing tints the send lens. Submitting the draft clears the lens and adds the message to the glass scroll area.

## Install

```sh
npx motion-ui-skill add glass-discord-chat
```

## Usage

```tsx
import { GlassDiscordChat, type GlassDiscordChatProps } from "@/components/liquid-glass/glass-discord-chat";

export function MediaPreview(props: GlassDiscordChatProps) {
  return <GlassDiscordChat {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Discord Chat](../craft/discord-chat.md).
