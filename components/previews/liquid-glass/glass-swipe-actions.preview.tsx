"use client";

import { useState } from "react";
import { GlassSwipeActions, SwipeActionsRow } from "@/components/liquid-glass/glass-swipe-actions";

export function GlassSwipeActionsPreview() {
  const [pinned, setPinned] = useState(false);
  const [read, setRead] = useState(false);
  return <div className="mx-auto w-full min-w-0 max-w-md p-3">
    <GlassSwipeActions label="Dispatch inbox">
      <SwipeActionsRow label="Ridge survey"
        leading={[{label: pinned ? "Unpin dispatch" : "Pin dispatch", icon: <span aria-hidden="true">⚑</span>, tone:"accent", keepRow: true, onSelect: () => setPinned(v=>!v)}]}
        trailing={[{label: read ? "Mark unread" : "Mark read", icon: <span aria-hidden="true">✓</span>, keepRow: true, onSelect: () => setRead(v=>!v)}]}>
        <div className="min-w-0 py-4 pl-3"><div className="text-xs uppercase tracking-wide text-muted-foreground">Dispatch 08</div><strong className="block text-base">Ridge survey</strong><div role="status" className="text-xs text-muted-foreground">{pinned ? "Pinned · " : ""}{read ? "Read" : "Unread"}</div></div>
      </SwipeActionsRow>
    </GlassSwipeActions>
    <p className="mt-3 text-xs text-muted-foreground">Swipe either way, or open the row’s actions.</p>
  </div>;
}
export default GlassSwipeActionsPreview;
