import { useLayoutEffect, useRef } from "react";

/** Correct legacy inline menus at the viewport edges without replacing their placement, transforms or portal. */
export function useNavigationBounds(enabled: boolean) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const host = ref.current?.parentElement;
    if (!enabled || !host) return;
    const old = host.style.translate;
    const current = getComputedStyle(host).translate;
    // Tailwind v4 may put the centering transform in the independent translate property.
    const [baseX, baseY = "0px"] = current !== "none" && current ? current.split(/\s+/) : ["0px","0px"];
    let x = 0, y = 0, frame = 0;
    const fit = () => {
      frame = 0;
      const box = host.getBoundingClientRect(), v = window.visualViewport;
      const left = (v?.offsetLeft ?? 0) + 8, top = (v?.offsetTop ?? 0) + 8;
      const right = left + (v?.width ?? document.documentElement.clientWidth) - 16;
      const bottom = top + (v?.height ?? document.documentElement.clientHeight) - 16;
      if (!box.width || !box.height) return;
      const dx = Math.max(left - (box.left-x), Math.min(0, right - (box.right-x)));
      const dy = Math.max(top - (box.top-y), Math.min(0, bottom - (box.bottom-y)));
      if (Math.abs(dx-x)<.5 && Math.abs(dy-y)<.5) return;
      x = dx; y = dy;
      // A global transition on translate otherwise leaves one painted frame outside the viewport.
      const transition = host.style.transitionProperty;
      host.style.transitionProperty = "none";
      host.style.translate = x || y ? `calc(${baseX} + ${x}px) calc(${baseY} + ${y}px)` : old;
      host.getBoundingClientRect();
      host.style.transitionProperty = transition;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(fit); };
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null; ro?.observe(host);
    fit(); const settled = setTimeout(schedule, 250);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, {capture: true, passive: true});
    window.visualViewport?.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame); clearTimeout(settled); ro?.disconnect();
      window.removeEventListener("resize", schedule); window.removeEventListener("scroll", schedule, true);
      window.visualViewport?.removeEventListener("resize", schedule);
      host.style.translate = old;
    };
  }, [enabled]);
  return ref;
}
