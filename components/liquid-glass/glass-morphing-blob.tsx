"use client";

import { useEffect, useId, useRef } from "react";
import { MorphingBlob, type MorphingBlobProps } from "@/components/craft/morphing-blob";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { bound, useVisibleScene } from "./lanes/backgrounds/scene";

export type GlassMorphingBlobProps = MorphingBlobProps;

export function GlassMorphingBlob({ width = 400, height = 400, baseRadius = 120, speed = .7, points = 8, variance = 28,
  stiffness = 45, damping = 9, cursorFollow = true, cursorStrength = .35, cursorSmoothness = .08, colors = ["#7c3aed", "#06b6d4"], className, ...props }: GlassMorphingBlobProps) {
  const svg = useRef<SVGSVGElement>(null);
  const body = useRef<SVGGElement>(null);
  const light = useRef<SVGFEPointLightElement>(null);
  const id = "globule-" + useId().replace(/[^\w-]/g, "");
  const visible = useVisibleScene(svg);
  const reduced = useMotionPreference();
  const w = Math.max(1, width), h = Math.max(1, height), radius = Math.max(1, baseRadius);
  useEffect(() => {
    const node = svg.current, group = body.current, lamp = light.current;
    if (!node || !group || !lamp) return;
    let frame = 0;
    let x = w / 2, y = h / 2;
    function paint() {
      frame = 0;
      group!.style.transform = `translate(${(x - w / 2) * cursorStrength}px,${(y - h / 2) * cursorStrength}px)`;
      lamp!.setAttribute("x", String(w * .17 + x * .4)); lamp!.setAttribute("y", String(h * .04 + y * .4));
    }
    function track(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = node!.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const localX = (event.clientX - rect.left) / rect.width, localY = (event.clientY - rect.top) / rect.height;
      const within = localX >= 0 && localX <= 1 && localY >= 0 && localY <= 1;
      x = within ? w * localX : w / 2; y = within ? h * localY : h / 2;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    if (!visible || reduced || !cursorFollow) return;
    window.addEventListener("pointermove", track, { passive: true });
    return () => { window.removeEventListener("pointermove", track); cancelAnimationFrame(frame); };
  }, [w, h, visible, reduced, cursorFollow, cursorStrength]);
  return <svg ref={svg} viewBox={`0 0 ${w} ${h}`} width={width} height={height} aria-hidden="true" role="presentation" className={className} {...props} data-glass-blob="">
    <defs>
      <linearGradient id={id + "-tint"} x2="1" y2="1"><stop stopColor={colors[0]}/><stop offset="1" stopColor={colors[1]}/></linearGradient>
      <filter id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feComponentTransfer in="SourceAlpha" result="contour"><feFuncA type="linear" slope="4" intercept="-1.45"/></feComponentTransfer>
        <feGaussianBlur in="contour" stdDeviation={Math.max(2, radius * .065)} result="curvature"/>
        <feSpecularLighting in="curvature" surfaceScale={radius * .28} specularConstant="1.1" specularExponent="20" lightingColor="#f4ffff" result="specular">
          <fePointLight ref={light} x={w * .37} y={h * .24} z={radius * 1.28}/>
        </feSpecularLighting>
        <feComposite in="specular" in2="contour" operator="in" result="rim"/>
        <feComposite in="SourceGraphic" in2="contour" operator="in"/>
        <feComponentTransfer><feFuncA type="linear" slope=".53"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="rim"/></feMerge>
      </filter>
    </defs>
    <g ref={body} data-blob-body="" style={{ transition: reduced ? undefined : `transform ${Math.round(16 / bound(cursorSmoothness, .01, 1))}ms ease-out` }}>
      <g filter={`url(#${id})`}>
        {visible && !reduced ? <MorphingBlob width={w} height={h} points={bound(Math.round(points), 3, 64)} baseRadius={radius} variance={variance}
          stiffness={stiffness} damping={damping} speed={speed} colors={colors} cursorFollow={false} /> :
          <circle cx={w / 2} cy={h / 2} r={radius} fill={`url(#${id}-tint)`}/>}
      </g>
    </g>
  </svg>;
}
