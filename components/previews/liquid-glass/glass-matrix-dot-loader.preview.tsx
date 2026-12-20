"use client";

import { GlassMatrixDotLoader } from "../../liquid-glass/glass-matrix-dot-loader";

export function GlassMatrixDotLoaderPreview() {
  return (
    <div className="flex items-center justify-center p-8">
      <GlassMatrixDotLoader rows={4} cols={4} size={8} gap={8} />
    </div>
  );
}
export default GlassMatrixDotLoaderPreview;
