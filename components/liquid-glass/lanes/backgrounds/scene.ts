"use client";

import { useEffect, useState, type RefObject } from "react";

export function useVisibleScene(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let intersecting = typeof IntersectionObserver !== "function";
    const update = () => setVisible(intersecting && !document.hidden);
    const observer = typeof IntersectionObserver === "function" ? new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      update();
    }) : null;
    observer?.observe(node);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);
  return visible;
}

let shaderSupport: boolean | undefined;
export function supportsShader() {
  if (shaderSupport === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      shaderSupport = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch { shaderSupport = false; }
  }
  return shaderSupport;
}

export const bound = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
