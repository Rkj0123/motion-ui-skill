import type { KeyboardEvent } from "react";

/** The focused action remains the tab stop; Arrow keys wrap inside this menu only. */
export function menuKey(event: KeyboardEvent<HTMLElement>) {
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([disabled]):not([aria-disabled="true"])')];
  const index = items.indexOf(document.activeElement as HTMLElement);
  if (!items.length || event.altKey || event.ctrlKey || event.metaKey) return;
  const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
    : event.key === "ArrowDown" ? (index + 1) % items.length
    : event.key === "ArrowUp" ? (Math.max(0, index) + items.length - 1) % items.length : -1;
  if (next >= 0) { event.preventDefault(); items[next].focus(); }
}

export function tabKey(event: KeyboardEvent<HTMLElement>) {
  const key = event.key;
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(key) || event.altKey || event.ctrlKey || event.metaKey) return;
  const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])')];
  const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
  if (index < 0) return;
  const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
  const delta = (key === "ArrowRight") !== rtl ? 1 : -1;
  const target = key === "Home" ? tabs[0] : key === "End" ? tabs[tabs.length - 1] : tabs[(index + delta + tabs.length) % tabs.length];
  event.preventDefault();
  target.focus();
  target.click();
}
