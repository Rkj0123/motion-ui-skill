import { useEffect, useRef, type RefObject } from "react";

const selector = 'button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Use only with source dialogs that do not already manage focus via Radix/Vaul or a focus trap. */
export function useNavigationDialog<T extends HTMLElement>(open: boolean, panel: RefObject<T | null>, escape?: () => void) {
  const onEscape = useRef(escape);
  onEscape.current = escape;
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const controls = () => [...(panel.current?.querySelectorAll<HTMLElement>(selector) ?? [])]
      .filter(el => !el.closest('[hidden],[inert],[aria-hidden="true"]') && el.getClientRects().length > 0);
    const focus = () => {
      if (!panel.current || panel.current.contains(document.activeElement)) return;
      (controls()[0] ?? panel.current).focus({preventScroll: true});
    };
    focus();
    const frame = requestAnimationFrame(focus);
    const onKey = (event: KeyboardEvent) => {
      if (!panel.current || event.defaultPrevented) return;
      if (event.key === "Escape" && onEscape.current) {
        event.preventDefault(); onEscape.current(); return;
      }
      if (event.key !== "Tab") return;
      const list = controls(), first = list[0], last = list.at(-1), current = document.activeElement;
      if (!first) { event.preventDefault(); panel.current.focus(); }
      else if (event.shiftKey && (current === first || current === panel.current || !panel.current.contains(current))) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && (current === last || !panel.current.contains(current))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame); document.removeEventListener("keydown", onKey);
      if (previous?.isConnected && (document.activeElement === document.body || panel.current?.contains(document.activeElement))) previous.focus({preventScroll:true});
    };
  }, [open, panel]);
}
