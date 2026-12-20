"use client";

import { NavigationMaterial } from "./lanes/navigation/material";
import { menuKey } from "./lanes/navigation/keys";


import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  cloneElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
} from "react";

import { cn } from "@/lib/cn";

import { ChevronsUpDown, Plus } from "lucide-react";
import { NextJs } from "@/icons/brands/next-js";
import { Vercel } from "@/icons/brands/vercel";
import { Github } from "@/icons/brands/github";

export type WorkspaceItem = Readonly<{
  id: string;
  name?: string;
  icon?: ReactElement;
  plan?: string;
  active?: boolean;
  separator?: boolean;
}>;

export type WorkspaceSwitcherDropdownProps = Readonly<
  {
    triggerAriaLabel?: string;
    menuAriaLabel?: string;
    createLabel?: string;
    workspaces?: readonly WorkspaceItem[];
    onWorkspaceChange?: (workspace: WorkspaceItem) => void;
    onCreateWorkspace?: () => void;
  } & ComponentPropsWithoutRef<"div">
>;

const defaultWorkspaces: readonly WorkspaceItem[] = [
  {
    id: "appui",
    name: "App UI",
    icon: <NextJs />,
    plan: "Pro",
    active: true,
  },
  {
    id: "vercel",
    name: "Vercel Team",
    icon: <Vercel />,
    plan: "Free",
  },
  {
    id: "github",
    name: "Open Source",
    icon: <Github />,
    plan: "Team",
  },
  { id: "separator-create", separator: true },
  { id: "create", name: "Create workspace" },
];

type WorkspaceRowProps = Readonly<{
  item: WorkspaceItem;
  onSelect: (item: WorkspaceItem) => void;
  createLabel: string;
}>;

function WorkspaceRow({ item, onSelect, createLabel }: WorkspaceRowProps) {
  if (item.separator) {
    return <hr className="border-0 border-t border-neutral-100" />;
  }

  const isCreate = item.id === "create";

  return (
    <button data-glass-host="" data-nav-optic="selection"
      type="button"
      role="menuitem"
      aria-label={isCreate ? createLabel : item.name}
      aria-current={item.active ? "true" : undefined}
      onClick={() => onSelect(item)}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-[12px] font-medium transition-colors",
        item.active
          ? "bg-neutral-50 text-foreground"
          : "text-foreground hover:bg-muted",
      )}
    ><NavigationMaterial kind="selection" when={!!item.active} engaged={!!item.active} />
      <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
        {isCreate ? (
          <Plus size={14} strokeWidth={2} />
        ) : item.icon ? (
          cloneElement(item.icon as ReactElement<{ size?: number }>, {
            size: 14,
          })
        ) : null}
      </span>
      <span className="min-w-0 flex-1 truncate">
        {isCreate ? createLabel : item.name}
      </span>
      {!isCreate && item.plan ? (
        <span className="shrink-0 text-[10px] text-muted-foreground">
          {item.plan}
        </span>
      ) : null}
    </button>
  );
}

// Org switcher — rectangular bar trigger, inline expand menu (same width).
export const WorkspaceSwitcherDropdown = forwardRef<
  HTMLDivElement,
  WorkspaceSwitcherDropdownProps
>(
  (
    {
      triggerAriaLabel = "Switch workspace",
      menuAriaLabel = "Workspace list",
      createLabel = "Create workspace",
      workspaces = defaultWorkspaces,
      onWorkspaceChange,
      onCreateWorkspace,
      className,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const returnFocus = () => rootRef.current?.querySelector<HTMLButtonElement>('[aria-haspopup="menu"]')?.focus();
    useEffect(() => { if (open) rootRef.current?.querySelector<HTMLElement>('[role^="menuitem"]')?.focus(); }, [open]);
    const menuId = useId();

    const activeWorkspace =
      workspaces.find((w) => w.active && !w.separator) ??
      workspaces.find((w) => !w.separator && w.id !== "create");

    useEffect(() => {
      const closeOnOutside = (event: globalThis.MouseEvent) => {
        if (!rootRef.current?.contains(event.target as Node)) {
          setOpen(false);
        }
      };

      const closeOnEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape" && rootRef.current?.contains(document.activeElement)) { setOpen(false); returnFocus(); }
      };

      document.addEventListener("mousedown", closeOnOutside);
      document.addEventListener("keydown", closeOnEscape);
      return () => {
        document.removeEventListener("mousedown", closeOnOutside);
        document.removeEventListener("keydown", closeOnEscape);
      };
    }, []);

    const handleWorkspaceSelect = (item: WorkspaceItem) => {
      setOpen(false);
      returnFocus();
      if (item.id === "create") {
        onCreateWorkspace?.();
      } else {
        onWorkspaceChange?.(item);
      }
    };

    const toggleOpen = () => setOpen((prev) => !prev);

    return (
      <div
        ref={ref}
        data-slot="workspace-switcher-dropdown"
        className={cn("relative inline-block font-sans", className)}
        {...props}
      >
        <div
          ref={rootRef}
          className={cn(
            "w-56 overflow-hidden rounded-lg border border-neutral-200 bg-background",
            open && "shadow-[0_12px_32px_-12px_rgba(0,0,0,0.1)]",
          )}
        >
          <button data-glass-host="" data-nav-optic="anchor"
            type="button"
            aria-label={`${triggerAriaLabel}: ${activeWorkspace?.name ?? "Workspace"}`}
            aria-expanded={open}
            aria-haspopup="menu"
            aria-controls={open ? menuId : undefined}
            onClick={toggleOpen}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (event.key === "ArrowDown") setOpen(true); else toggleOpen();
              }
            }}
            className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-left"
          ><NavigationMaterial kind="anchor" engaged={open} signal={open} />
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-neutral-100 bg-neutral-50">
              {activeWorkspace?.icon ? (
                cloneElement(
                  activeWorkspace.icon as ReactElement<{ size?: number }>,
                  { size: 15 },
                )
              ) : (
                <span className="text-[10px] font-semibold text-muted-foreground">
                  {activeWorkspace?.name?.charAt(0) ?? "W"}
                </span>
              )}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-medium text-foreground">
                {activeWorkspace?.name ?? "Workspace"}
              </span>
              {activeWorkspace?.plan ? (
                <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                  {activeWorkspace.plan} plan
                </span>
              ) : null}
            </span>

            <ChevronsUpDown size={14} className="shrink-0 text-muted-foreground" />
          </button>

          {open ? (
            <div data-glass-host="" data-nav-optic="panel"
              id={menuId}
              role="menu" onKeyDown={menuKey}
              aria-label={menuAriaLabel}
              className="border-t border-neutral-100 py-1"
            ><NavigationMaterial kind="panel" engaged={open} />
              {workspaces.map((item) => (
                <WorkspaceRow
                  key={item.id}
                  item={item}
                  createLabel={createLabel}
                  onSelect={handleWorkspaceSelect}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);

WorkspaceSwitcherDropdown.displayName = "WorkspaceSwitcherDropdown";

export { WorkspaceSwitcherDropdown as GlassWorkspaceSwitcher };
export default WorkspaceSwitcherDropdown;
