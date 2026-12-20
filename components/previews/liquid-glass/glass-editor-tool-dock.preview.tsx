"use client";

import { EditorToolDock } from "@/components/liquid-glass/glass-editor-tool-dock";

export function EditorToolDockDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <EditorToolDock />
    </div>
  );
}
export { EditorToolDockDemo as GlassEditorToolDockPreview };
export default EditorToolDockDemo;
