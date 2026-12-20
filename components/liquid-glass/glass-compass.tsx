"use client";

import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import { CompassWidget, type CompassWidgetProps } from "@/components/widgets/compass-widget";
import { createPortal } from "@/lib/portal";

export type GlassCompassProps = CompassWidgetProps;

export const GlassCompass = forwardRef<HTMLDivElement, GlassCompassProps>(function GlassCompass(props, ref) {
  const [face, setFace] = useState<HTMLDivElement | null>(null);
  const cursor = useRef<SVGGElement>(null);
  const id = "compass-cut-" + useId().replace(/[^\w-]/g, "");
  const attach = useCallback((node: HTMLDivElement | null) => {
    setFace(node);
    if (typeof ref === "function") return ref(node);
    if (ref) ref.current = node;
  }, [ref]);
  useEffect(() => {
    const dial = face?.querySelector("svg g[transform^='rotate(']");
    const jewel = cursor.current;
    if (!dial || !jewel) return;
    const orient = () => jewel.setAttribute("transform", dial.getAttribute("transform") ?? "");
    orient();
    const observer = new MutationObserver(orient);
    observer.observe(dial, { attributes: true, attributeFilter: ["transform"] });
    return () => observer.disconnect();
  }, [face]);
  return <><CompassWidget {...props} ref={attach}/>
    {face && createPortal(<svg viewBox="0 0 176 176" aria-hidden="true" data-compass-optic="" className="pointer-events-none absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e5fff4"/><stop offset=".36" stopColor="#6ed7c7"/><stop offset=".64" stopColor="#286873"/><stop offset="1" stopColor="#c7f4e5"/></linearGradient>
        <radialGradient id={id+"-rim"}><stop offset=".82" stopColor="#d2f7ff" stopOpacity="0"/><stop offset=".94" stopColor="#b0e9ee" stopOpacity=".15"/><stop offset=".98" stopColor="#ecffff" stopOpacity=".45"/><stop offset="1" stopColor="#4c969e" stopOpacity=".35"/></radialGradient>
      </defs>
      <circle cx="88" cy="84" r="58" fill={`url(#${id}-rim)`}/>
      <g ref={cursor} data-compass-bearing=""><path d="M88 28 91.6 37 88 40.4 84.4 37Z" fill={`url(#${id})`} stroke="#effffb" strokeWidth=".6"/>
        <path d="M88 28V40.4L91.6 37Z" fill="#04a79a" fillOpacity=".36"/><path d="m85.4 36.6 2.6-6.3" stroke="#fff" strokeWidth=".8"/></g>
    </svg>,face)}
  </>;
});
