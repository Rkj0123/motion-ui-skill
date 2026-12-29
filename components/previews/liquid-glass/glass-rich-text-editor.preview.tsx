"use client";

import React from "react";
import { GlassRichTextEditor as RichTextEditor } from "../../liquid-glass/glass-rich-text-editor";

export function GlassRichTextEditorPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <RichTextEditor />
      </div>
    </div>
  );
}
