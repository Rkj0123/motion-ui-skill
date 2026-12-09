#!/usr/bin/env python3
"""
Deterministic recategorization and Liquid Glass catalog builder for Motion UI.

Redistributes the existing components and the Liquid Glass collection
into the 12 canonical categories, sets featured flags and Liquid Glass verbs, and
validates completeness.

Usage:
  python3 scripts/recategorize.py --check
  python3 scripts/recategorize.py --write
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT / "catalog.json"

CATEGORIES = [
    {
        "slug": "liquid-glass",
        "name": "Liquid Glass",
        "short": "Liquid Glass",
        "badge": "New",
        "description": "WebGL2-refracted liquid glass controls, overlays, surfaces, and page sweeps.",
    },
    {
        "slug": "agents",
        "name": "AI Agents",
        "short": "Agents",
        "description": "Conversational AI surfaces: messages, prompt composers, approvals, code blocks, diffs, and streaming activity.",
    },
    {
        "slug": "buttons",
        "name": "Buttons & Actions",
        "short": "Buttons",
        "description": "Tactile 3D keys, magnetic CTAs, hold/slide confirmations, button groups, and micro-action controls.",
    },
    {
        "slug": "inputs",
        "name": "Inputs & Forms",
        "short": "Inputs",
        "description": "Text fields, selects, comboboxes, sliders, switches, checkboxes, OTP inputs, date pickers, and forms.",
    },
    {
        "slug": "navigation",
        "name": "Navigation & Overlays",
        "short": "Navigation",
        "description": "Tabs, docks, sidebars, menus, dropdowns, popovers, dialogs, drawers, accordions, and page transitions.",
    },
    {
        "slug": "cards",
        "name": "Cards & Widgets",
        "short": "Cards",
        "description": "Interactive cards, iOS-inspired status widgets, clocks, passes, folders, badges, and profile surfaces.",
    },
    {
        "slug": "typography",
        "name": "Text & Numbers",
        "short": "Text",
        "description": "Kinetic text reveals, morphs, scrambles, editorial typography, rolling counters, countdowns, and keycaps.",
    },
    {
        "slug": "feedback",
        "name": "Feedback & Loaders",
        "short": "Feedback",
        "description": "Loaders, skeletons, progress rings, toasts, alerts, banners, notifications, confetti, and status marks.",
    },
    {
        "slug": "data",
        "name": "Data & Charts",
        "short": "Data",
        "description": "Virtualized tables, area/line/bar/donut/treemap charts, heatmaps, timelines, gauges, and telemetry HUDs.",
    },
    {
        "slug": "backgrounds",
        "name": "Backgrounds & Shaders",
        "short": "Backgrounds",
        "description": "Ambient gradient washes, SVG/CSS patterns, WebGL shaders, liquid metal, starfields, and particle canvases.",
    },
    {
        "slug": "media",
        "name": "Media, Mockups & Social",
        "short": "Media",
        "description": "Device mockups, photo frames, polaroids, carousels, audio players, and social post/profile cards.",
    },
    {
        "slug": "blocks",
        "name": "Page Blocks",
        "short": "Blocks",
        "description": "Composable app and marketing blocks: heroes, kanban boards, calendars, pricing, auth flows, and dashboards.",
    },
]

LIQUID_GLASS_SPECS = [
    {
        "slug": "glass-button",
        "name": "Glass Button",
        "verb": "Press",
        "description": "A button made of WebGL2 liquid glass that swells under the pointer and bends the page behind it.",
        "entry": "components/liquid-glass/glass-button.tsx",
    },
    {
        "slug": "glass-action-button",
        "name": "Glass Action Button",
        "verb": "Merge",
        "description": "An async action button whose arrow droplet melts into the body on press and stays merged.",
        "entry": "components/liquid-glass/glass-action-button.tsx",
    },
    {
        "slug": "glass-tabs",
        "name": "Glass Tabs",
        "verb": "Travel",
        "description": "A segmented control whose active selection travels across options as a magnifying glass lens.",
        "entry": "components/liquid-glass/glass-tabs.tsx",
    },
    {
        "slug": "glass-badge",
        "name": "Glass Badge",
        "verb": "Flow",
        "description": "A small tinted glass drop with text flowing continuously beneath a refracting rim.",
        "entry": "components/liquid-glass/glass-badge.tsx",
    },
    {
        "slug": "glass-slide-to-confirm",
        "name": "Glass Slide To Confirm",
        "verb": "Drag",
        "description": "A deliberate slide-to-confirm track whose glass thumb bends the fill and label as you drag.",
        "entry": "components/liquid-glass/glass-slide-to-confirm.tsx",
    },
    {
        "slug": "glass-card",
        "name": "Glass Card",
        "verb": "Hold",
        "description": "A frosted liquid glass card whose rim bends content behind it while foreground text stays crisp.",
        "entry": "components/liquid-glass/glass-card.tsx",
    },
    {
        "slug": "glass-button-group",
        "name": "Glass Button Group",
        "verb": "Share",
        "description": "Related toolbar actions sharing one body of glass and a single lens with hover label reveals.",
        "entry": "components/liquid-glass/glass-button-group.tsx",
    },
    {
        "slug": "glass-range-slider",
        "name": "Glass Range Slider",
        "verb": "Slide",
        "description": "A range slider whose frosted pill thumb opens into a wide clear refracting lens while held.",
        "entry": "components/liquid-glass/controls/RangeSlider.tsx",
    },
    {
        "slug": "glass-switch",
        "name": "Glass Switch",
        "verb": "Flip",
        "description": "An on/off toggle whose frosted knob swells into a clear lens while crossing or flicking across the track.",
        "entry": "components/liquid-glass/controls/Switch.tsx",
    },
    {
        "slug": "glass-checkbox",
        "name": "Glass Checkbox",
        "verb": "Tick",
        "description": "A checkbox beneath a clear liquid glass cap that bends the recessed well and checkmark below.",
        "entry": "components/liquid-glass/controls/Checkbox.tsx",
    },
    {
        "slug": "glass-select",
        "name": "Glass Select",
        "verb": "Stretch",
        "description": "A select whose glass list swells out of its trigger on a stretching neck that snaps open.",
        "entry": "components/liquid-glass/glass-select.tsx",
    },
    {
        "slug": "glass-dropdown-menu",
        "name": "Glass Dropdown Menu",
        "verb": "Open",
        "description": "An action menu that stretches out of its trigger or unfolds around a button or GlassButtonGroup.",
        "entry": "components/liquid-glass/glass-dropdown-menu.tsx",
    },
    {
        "slug": "glass-popover",
        "name": "Glass Popover",
        "verb": "Unfold",
        "description": "A compact floating panel that unfolds directly out of its trigger button and folds back on dismiss.",
        "entry": "components/liquid-glass/glass-popover.tsx",
    },
    {
        "slug": "glass-menu",
        "name": "Glass Menu",
        "verb": "Grow",
        "description": "A full-featured glass menu that pours from its trigger with checkboxes, radios, shortcuts, and submenus.",
        "entry": "components/liquid-glass/glass-menu.tsx",
    },
    {
        "slug": "glass-search",
        "name": "Glass Search",
        "verb": "Find",
        "description": "A multi-layer glass search field whose sources bud off as droplets while idle and stream results.",
        "entry": "components/liquid-glass/glass-search.tsx",
    },
    {
        "slug": "glass-dialog",
        "name": "Glass Dialog",
        "verb": "Rise",
        "description": "A frosted liquid glass modal or alert dialog that rises from the centre with spring settle.",
        "entry": "components/liquid-glass/glass-dialog.tsx",
    },
    {
        "slug": "glass-accordion",
        "name": "Glass Accordion",
        "verb": "Part",
        "description": "Glass pills that morph into cards or a stack of glass tiles that part smoothly to reveal each section.",
        "entry": "components/liquid-glass/glass-accordion.tsx",
    },
    {
        "slug": "glass-toaster",
        "name": "Glass Toaster",
        "verb": "Arrive",
        "description": "Stacked liquid glass toast notifications whose arrival gently pulls the page before settling.",
        "entry": "components/liquid-glass/glass-toast.tsx",
    },
    {
        "slug": "glass-tilt-card",
        "name": "Glass Tilt Card",
        "verb": "Tilt",
        "description": "A frosted card that tilts toward the pointer, catches a moving highlight and springs back to rest.",
        "entry": "components/liquid-glass/glass-tilt-card.tsx",
    },
    {
        "slug": "glass-animated-badge",
        "name": "Glass Animated Badge",
        "verb": "Shift",
        "description": "A refracting status capsule with six states, animated icon and label changes, and a still reduced-motion presentation.",
        "entry": "components/liquid-glass/glass-animated-badge.tsx",
    },
    {
        "slug": "glass-sweep",
        "name": "Glass Sweep",
        "verb": "Turn",
        "description": "A WebGL2 View Transition wave or colour band that sweeps across the screen as one state turns into the next.",
        "entry": "components/liquid-glass/glass-sweep.ts",
    },
]

# Explicit slug overrides for every existing 617 component so classification is 100% deterministic.
EXPLICIT_CATEGORY_MAP: dict[str, str] = {
    # --- agents (28) ---
    "message-bubble": "agents",
    "message": "agents",
    "todo-list": "agents",
    "prompt-input": "agents",
    "message-scroller": "agents",
    "code-block": "agents",
    "approval-card": "agents",
    "file-diff": "agents",
    "streaming-response": "agents",
    "image-generation": "agents",
    "agent-activity": "agents",
    "loading-states": "agents",
    "tool-approval": "agents",
    "citations": "agents",
    "tool-result": "agents",
    "ai-sidebar": "agents",
    "chat-app": "agents",
    "thinking-states": "agents",
    "matrix-orb": "agents",
    "web-search": "agents",
    "ai-status": "agents",
    "json-viewer": "agents",
    "chat-thread": "agents",
    "comment-thread": "agents",
    "ai-agent-activity": "agents",
    "ai-response": "agents",
    "thinking-orb": "agents",
    "text-stream": "agents",

    # --- buttons ---
    "button": "buttons",
    "action-button": "buttons",
    "split-button": "buttons",
    "button-group": "buttons",
    "floating-button-group": "buttons",
    "expanding-button-group": "buttons",
    "expanding-arrow-button": "buttons",
    "expandable-control": "buttons",
    "expandable-action-bar": "buttons",
    "overflow-actions": "buttons",
    "action-swap": "buttons",
    "copy-button": "buttons",
    "craft-copy-button": "buttons",
    "copy-email": "buttons",
    "haptic-pressable": "buttons",
    "glow-button": "buttons",
    "book-call-button": "buttons",
    "liquid-ripple-button": "buttons",
    "magnetic-button": "buttons",
    "morphing-button": "buttons",
    "neon-edge-button": "buttons",
    "rainbow-button": "buttons",
    "get-pro-button": "buttons",
    "raised-button": "buttons",
    "discover-button": "buttons",
    "theme-toggle": "buttons",
    "theme-switch": "buttons",
    "theme-switch-eclipse": "buttons",
    "theme-switch-split": "buttons",
    "theme-switch-rise": "buttons",
    "icon-morph": "buttons",
    "morphing-icon": "buttons",
    "hold-to-confirm": "buttons",
    "confirm-morph": "buttons",
    "delete-button": "buttons",
    "delete-with-smoky-dissolve": "buttons",
    "particle-delete": "buttons",
    "drag-to-confirm": "buttons",
    "reactions": "buttons",
    "emoji-reaction": "buttons",
    "learn-more-hover": "buttons",
    "3d-button": "buttons",
    "3d-icon-button": "buttons",
    "soft-ui-button": "buttons",
    "inset-button": "buttons",
    "soft-pill-button": "buttons",
    "depth-outline-button": "buttons",
    "sheen-pill-button": "buttons",
    "prism-depth-button": "buttons",
    "cinder-latch-button": "buttons",
    "slide-to-confirm-button": "buttons",
    "hold-to-delete-button": "buttons",
    "add-to-cart-button": "buttons",
    "like-button": "buttons",
    "download-button": "buttons",
    "follow-button": "buttons",
    "bookmark-save-button": "buttons",
    "aqua-button": "buttons",
    "ash-burst-button": "buttons",
    "brutal-button": "buttons",
    "chrome-button": "buttons",
    "click-powerup": "buttons",
    "command-button": "buttons",
    "confetti-button": "buttons",
    "cooldown-button": "buttons",
    "demonic-button": "buttons",
    "dither-button": "buttons",
    "doubt-button": "buttons",
    "evil-eye-button": "buttons",
    "frame-button": "buttons",
    "glitch-button": "buttons",
    "highlight-button": "buttons",
    "hold-button": "buttons",
    "minecraft-button": "buttons",
    "minimal-button": "buttons",
    "morph-status-button": "buttons",
    "movie-pass-button": "buttons",
    "reveal-button": "buttons",
    "shiny-button": "buttons",
    "slide-to-detonate": "buttons",
    "sticky-button": "buttons",
    "thruster-button": "buttons",
    "troll-button": "buttons",

    # --- inputs ---
    "input": "inputs",
    "textarea": "inputs",
    "password-input": "inputs",
    "password-field": "inputs",
    "password-strength": "inputs",
    "search-field": "inputs",
    "expanding-search": "inputs",
    "ios-search-bar": "inputs",
    "select": "inputs",
    "morph-select": "inputs",
    "combobox": "inputs",
    "autocomplete": "inputs",
    "multi-select": "inputs",
    "cascader": "inputs",
    "switch": "inputs",
    "liquid-toggle": "inputs",
    "toggle": "inputs",
    "toggle-group": "inputs",
    "billing-toggle": "inputs",
    "dimple-switch": "inputs",
    "slate-chip-switch": "inputs",
    "realistic-switch": "inputs",
    "checkbox": "inputs",
    "radio": "inputs",
    "radio-group": "inputs",
    "radio-cards": "inputs",
    "range-slider": "inputs",
    "slider": "inputs",
    "elastic-slider": "inputs",
    "range-histogram-slider": "inputs",
    "adaptive-stepper": "inputs",
    "quantity-stepper-button": "inputs",
    "number-field": "inputs",
    "label": "inputs",
    "field": "inputs",
    "input-group": "inputs",
    "inline-edit": "inputs",
    "scrub-input": "inputs",
    "money-input": "inputs",
    "shortcut-recorder": "inputs",
    "mention-input": "inputs",
    "rich-text-editor": "inputs",
    "input-clear-with-dissolve": "inputs",
    "lock-input": "inputs",
    "tag-input": "inputs",
    "phone-input": "inputs",
    "file-dropzone": "inputs",
    "file-input": "inputs",
    "date-picker": "inputs",
    "date-range-picker": "inputs",
    "wheel-picker": "inputs",
    "time-picker": "inputs",
    "duration-picker": "inputs",
    "color-picker": "inputs",
    "rating": "inputs",
    "signature-pad": "inputs",
    "torque-dial": "inputs",
    "chip": "inputs",
    "chip-group": "inputs",
    "filter-toolbar": "inputs",
    "otp-boxed-input": "inputs",
    "otp-underline-input": "inputs",
    "input-otp": "inputs",
    "text-field-input": "inputs",
    "search-input": "inputs",
    "password-field-input": "inputs",
    "textarea-field-input": "inputs",
    "input-group-field": "inputs",
    "floating-label-field-input": "inputs",
    "select-field-input": "inputs",
    "phone-field-input": "inputs",
    "checkbox-field-input": "inputs",
    "switch-field-input": "inputs",
    "combobox-field-input": "inputs",
    "radio-group-field-input": "inputs",
    "file-upload-field-input": "inputs",
    "date-field-input": "inputs",
    "date-range-picker-card": "inputs",
    "login-form": "inputs",
    "craft-signup-form": "inputs",
    "contact-form": "inputs",
    "newsletter-form": "inputs",
    "forgot-password-form": "inputs",

    # --- navigation ---
    "tabs": "navigation",
    "gooey-nav": "navigation",
    "sticky-pages": "navigation",
    "morphing-tabs": "navigation",
    "expandable-tabs": "navigation",
    "segmented-control": "navigation",
    "segmented-toggle-button": "navigation",
    "linen-tab-button": "navigation",
    "dock": "navigation",
    "magnet-dock": "navigation",
    "mac-dock": "navigation",
    "app-dock": "navigation",
    "editor-tool-dock": "navigation",
    "presence-dock": "navigation",
    "spotlight-bar": "navigation",
    "bounce-sidebar": "navigation",
    "animated-sidebar": "navigation",
    "sidebar": "navigation",
    "sidebar-stackbits": "navigation",
    "hook-sidebar": "navigation",
    "proximity-sidebar": "navigation",
    "preview-rail": "navigation",
    "shared-layout-bg": "navigation",
    "breadcrumb": "navigation",
    "pagination": "navigation",
    "slide-pagination": "navigation",
    "scroll-progress": "navigation",
    "scroll-progress-nav": "navigation",
    "rail-toc": "navigation",
    "scroll-area": "navigation",
    "smooth-scroll": "navigation",
    "scroll-animation": "navigation",
    "pull-to-refresh": "navigation",
    "page-transition": "navigation",
    "car-smoke-page-transition": "navigation",
    "dropdown-menu": "navigation",
    "dropdown-menu-morph": "navigation",
    "origin-dropdown": "navigation",
    "file-menu": "navigation",
    "user-menu": "navigation",
    "kebab-actions": "navigation",
    "share-menu": "navigation",
    "filter-sort": "navigation",
    "workspace-switcher": "navigation",
    "context-menu": "navigation",
    "menubar": "navigation",
    "navigation-menu": "navigation",
    "morphing-mega-menu": "navigation",
    "branching-submenu": "navigation",
    "hamburger-menu": "navigation",
    "speed-dial": "navigation",
    "command": "navigation",
    "command-menu": "navigation",
    "spotlight-search": "navigation",
    "popover": "navigation",
    "hover-card": "navigation",
    "tooltip": "navigation",
    "peek-card": "navigation",
    "dialog": "navigation",
    "morphing-dialog": "navigation",
    "morphing-modal": "navigation",
    "center-morph-modal": "navigation",
    "drawer": "navigation",
    "sheet": "navigation",
    "bottom-sheet": "navigation",
    "family-drawer": "navigation",
    "accordion": "navigation",
    "bouncy-accordion": "navigation",
    "collapsible": "navigation",
    "stack-unfold-panel": "navigation",
    "stepper": "navigation",
    "swipe-actions": "navigation",
    "swipeable-list": "navigation",
    "resizable": "navigation",
    "resizable-panels": "navigation",
    "separator": "navigation",
    "cookie-consent": "navigation",
    "cursor-follower": "navigation",
    "focus-mode": "navigation",

    # --- cards ---
    "card": "cards",
    "tilt-card": "cards",
    "spotlight-card": "cards",
    "expandable-card": "cards",
    "card-resize": "cards",
    "card-stack": "cards",
    "stacked-cards-effect": "cards",
    "badge": "cards",
    "animated-badge": "cards",
    "avatar": "cards",
    "avatar-group": "cards",
    "icon-stack": "cards",
    "item": "cards",
    "analog-clock-roman": "cards",
    "analog-clock-minimal": "cards",
    "analog-clock-numeric": "cards",
    "ios-digital-clock": "cards",
    "airport-matrix-clock": "cards",
    "stopwatch": "cards",
    "pomodoro": "cards",
    "wifi-toggle": "cards",
    "voice-assistant": "cards",
    "ios-earbuds": "cards",
    "recorder-face": "cards",
    "battery-face": "cards",
    "compass": "cards",
    "bluetooth-face": "cards",
    "torch-face": "cards",
    "dnd-face": "cards",
    "ios-map-location": "cards",
    "focus-breath": "cards",
    "step-count": "cards",
    "hydration": "cards",
    "sleep-score": "cards",
    "heart-rate": "cards",
    "daily-activity-calendar": "cards",
    "month-picker-calendar": "cards",
    "week-strip-calendar": "cards",
    "calendar": "cards",
    "ios-calendar-widget": "cards",
    "event-countdown-card": "cards",
    "booking-slot-calendar": "cards",
    "flight-arrival": "cards",
    "minimal-agenda": "cards",
    "ride-pickup": "cards",
    "electric-scooter": "cards",
    "blob-profile": "cards",
    "editorial-staff-profile": "cards",
    "user-profile": "cards",
    "contact-profile": "cards",
    "team-member-profile-grid": "cards",
    "wallet-pass": "cards",
    "credit-card-glass": "cards",
    "money-card": "cards",
    "cinema-ticket": "cards",
    "event-ticket": "cards",
    "flight-boarding": "cards",
    "thermal-receipt": "cards",
    "payment-receipt-printer": "cards",
    "weather-snapshot": "cards",
    "retail-price-tag": "cards",
    "notepad": "cards",
    "folder-component": "cards",
    "mac-os-folder-cards": "cards",
    "stacked-folder-card": "cards",
    "ink-stamp-document": "cards",
    "folder-tab-card": "cards",
    "evil-eye": "cards",
    "nimbu-mirchi": "cards",
    "fluid-orb": "cards",

    # --- typography ---
    "text-animation": "typography",
    "text-reveal": "typography",
    "texts-reveal": "typography",
    "split-text": "typography",
    "text-swap": "typography",
    "text-morph": "typography",
    "text-shimmer": "typography",
    "in-view-title": "typography",
    "expandable-text": "typography",
    "pro-gradient-text": "typography",
    "glitch-text": "typography",
    "flip-text": "typography",
    "slot-text": "typography",
    "text-scramble-decoder": "typography",
    "scrollvelocitytext": "typography",
    "annotated-text": "typography",
    "number": "typography",
    "spinning-counter": "typography",
    "animated-counter": "typography",
    "countdown": "typography",
    "kbd": "typography",
    "keyboard-shortcuts": "typography",
    "drop-cap-editorial": "typography",
    "editorial-quote": "typography",
    "magazine-cover": "typography",
    "journal-writing": "typography",
    "denim-product-editorial": "typography",
    "daily-motivation": "typography",
    "cafe-menu-board": "typography",
    "gravity-letters": "typography",

    # --- feedback ---
    "loader": "feedback",
    "matrix-dot-loader": "feedback",
    "morphing-shape-loader": "feedback",
    "orbital-loading-ring": "feedback",
    "apple-hello-loader": "feedback",
    "spin-loader": "feedback",
    "text-loader": "feedback",
    "intro-loader": "feedback",
    "loaders-gooey-blobs": "feedback",
    "spinner": "feedback",
    "spinner-to-check-morph": "feedback",
    "page-loader-overlay": "feedback",
    "skeleton": "feedback",
    "skeleton-loader-and-reveal": "feedback",
    "progress": "feedback",
    "progress-ring": "feedback",
    "progress-ring-card": "feedback",
    "segmented-progress": "feedback",
    "usage-meter": "feedback",
    "alert": "feedback",
    "toast": "feedback",
    "undo-toast": "feedback",
    "sonner": "feedback",
    "animated-toast-stack": "feedback",
    "banner-stacking": "feedback",
    "apple-notification": "feedback",
    "toast-notification": "feedback",
    "email-notification": "feedback",
    "system-alert": "feedback",
    "chat-bubble-notification": "feedback",
    "deploy-notification": "feedback",
    "calendar-reminder-notification": "feedback",
    "payment-notification": "feedback",
    "incoming-call-notification": "feedback",
    "delivery-notification": "feedback",
    "notification": "feedback",
    "notification-bell": "feedback",
    "success-check": "feedback",
    "confetti": "feedback",
    "error-shake": "feedback",
    "empty": "feedback",
    "empty-state": "feedback",
    "payment-status": "feedback",
    "rocket-party-popper": "feedback",
    "click-spark": "feedback",
    "gravity-particle-burst": "feedback",
    "grid-reveal": "feedback",
    "batch-gesture-tray": "feedback",
    "selection-basket": "feedback",
    "drag-drop-with-physics": "feedback",

    # --- data ---
    "table": "data",
    "team-members-table": "data",
    "orders-table": "data",
    "users-select-table": "data",
    "recent-transactions-table": "data",
    "tasks-table": "data",
    "customers-table": "data",
    "expandable-data-row": "data",
    "sortable-data-table": "data",
    "advanced-data-table": "data",
    "smart-comparison": "data",
    "comparison-table": "data",
    "chart": "data",
    "bar-chart": "data",
    "line-chart": "data",
    "brush-chart": "data",
    "donut-chart": "data",
    "interactive-area-chart": "data",
    "streamgraph": "data",
    "ridgeline": "data",
    "treemap": "data",
    "waffle-chart": "data",
    "slope-chart": "data",
    "sparkline": "data",
    "gauge": "data",
    "metric-hud": "data",
    "metric-card": "data",
    "github-contribution": "data",
    "github-activity": "data",
    "activity-heatmap": "data",
    "timeline": "data",
    "interactive-timeline": "data",
    "recovery-ledger": "data",
    "dependency-trace": "data",
    "density-lens": "data",
    "terminal-log": "data",
    "code-snippet-deck": "data",
    "file-tree": "data",
    "tree-view": "data",
    "sortable-list": "data",
    "resource-links-panel": "data",
    "status-bars": "data",

    # --- backgrounds ---
    "shader-background": "backgrounds",
    "v-prism": "backgrounds",
    "liquid-metal": "backgrounds",
    "glyph-matrix": "backgrounds",
    "meteors": "backgrounds",
    "morphing-blob": "backgrounds",
    "shooting-stars": "backgrounds",
    "speed-warp": "backgrounds",
    "organic-shimmer": "backgrounds",
    "depth-corridor": "backgrounds",
    "aurora-background": "backgrounds",
    "coral-glow-background": "backgrounds",
    "mint-lagoon-background": "backgrounds",
    "sunset-bloom-background": "backgrounds",
    "honey-ember-background": "backgrounds",
    "tropical-tide-background": "backgrounds",
    "sunrise-horizon-background": "backgrounds",
    "linen-weave-background": "backgrounds",
    "sand-drift-background": "backgrounds",
    "frost-mesh-background": "backgrounds",
    "terrazzo-fragment-background": "backgrounds",
    "rain-prism-background": "backgrounds",
    "cherry-petal-background": "backgrounds",
    "ink-wash-background": "backgrounds",
    "halftone-pop-background": "backgrounds",
    "paper-fold-background": "backgrounds",
    "soft-spotlight-background": "backgrounds",
    "arc-bands-background": "backgrounds",
    "dark-aurora-background": "backgrounds",
    "dark-ember-background": "backgrounds",
    "dark-teal-depth-background": "backgrounds",
    "dark-arc-bands-background": "backgrounds",
    "dark-carbon-spotlight-background": "backgrounds",
    "dark-midnight-mesh-background": "backgrounds",
    "dark-ink-field-background": "backgrounds",
    "dark-rose-noir-background": "backgrounds",
    "diagonal-box-pattern": "backgrounds",
    "reverse-diagonal-box-pattern": "backgrounds",
    "dot-grid-pattern": "backgrounds",
    "line-grid-pattern": "backgrounds",
    "graph-paper-pattern": "backgrounds",
    "fine-grain-pattern": "backgrounds",

    # --- media ---
    "laptop": "media",
    "phone": "media",
    "ipad": "media",
    "apple-watch": "media",
    "browser": "media",
    "ipod": "media",
    "transform-box-frame": "media",
    "transform-plus-frame": "media",
    "sticky-note-polaroid-frame": "media",
    "hard-shadow-polaroid-frame": "media",
    "circle-cut-frame": "media",
    "polaroid-image": "media",
    "film-strip": "media",
    "gallery-grid": "media",
    "glass-overlay-image": "media",
    "photo-album": "media",
    "museum-placard": "media",
    "gallery-wall": "media",
    "photo-contact-sheet": "media",
    "stamp-postcard": "media",
    "slow-living-polaroid": "media",
    "now-playing-bar": "media",
    "music-player": "media",
    "music-playlist": "media",
    "audio-recorder": "media",
    "voice-note": "media",
    "audio-player": "media",
    "skeumorphic-music-card": "media",
    "instagram-post": "media",
    "threads-post": "media",
    "twitter-post": "media",
    "discord-chat": "media",
    "linked-in-profile": "media",
    "facebook-post": "media",
    "twitter-profile": "media",
    "github-repo": "media",
    "linked-in-post": "media",
    "travel-postcard": "media",
    "team-member": "media",
    "testimonial": "media",
    "profile-card": "media",
    "image-compare": "media",
    "image-open-tilt": "media",
    "split-showcase": "media",
    "carousel": "media",
    "cylinder-carousel": "media",
    "story-card": "media",
    "aspect-ratio": "media",
    "circular-orbit": "media",
    "hover-img": "media",
    "marquee": "media",
    "draggable-marquee": "media",

    # --- blocks ---
    "infinite-masonry": "blocks",
    "notification-stack": "blocks",
    "project-folder": "blocks",
    "availability-scheduler": "blocks",
    "card-folder": "blocks",
    "knockout-bracket": "blocks",
    "swap": "blocks",
    "command-palette": "blocks",
    "dynamic-island": "blocks",
    "morphing-search": "blocks",
    "file-upload": "blocks",
    "prediction-market": "blocks",
    "wallet-card": "blocks",
    "otp-input": "blocks",
    "bloom-menu": "blocks",
    "signup-form": "blocks",
    "sign-up": "blocks",
    "feedback-widget": "blocks",
    "not-found": "blocks",
    "golden-gate-404": "blocks",
    "kanban": "blocks",
    "filter-builder": "blocks",
    "action-sheet": "blocks",
    "event-calendar": "blocks",
    "gantt": "blocks",
    "resizable-panel": "blocks",
    "reorder-grid": "blocks",
    "frame": "blocks",
    "logo-marquee": "blocks",
    "plan-comparison": "blocks",
    "notification-center": "blocks",
    "changelog-feed": "blocks",
    "sign-in": "blocks",
    "login": "blocks",
    "login-centered": "blocks",
    "page-header": "blocks",
    "empty-states": "blocks",
    "site-header": "blocks",
    "hero-section": "blocks",
    "blog-grid": "blocks",
    "stats-band": "blocks",
    "cta-section": "blocks",
    "newsletter-signup": "blocks",
    "activity-feed": "blocks",
    "chat": "blocks",
    "form": "blocks",
    "pricing": "blocks",
    "toggle-pricing-cards": "blocks",
    "product-tour": "blocks",
    "footer": "blocks",
    "art-gallery": "blocks",
    "analytics-dashboard": "blocks",
    "active-sessions": "blocks",
    "dashboard-shell": "blocks",
    "faq": "blocks",
    "task-list": "blocks",
    "onboarding-checklist": "blocks",
    "step-player": "blocks",
}

FEATURED_SLUGS = {
    # All 19 liquid-glass components
    *(spec["slug"] for spec in LIQUID_GLASS_SPECS),
    # 28 hand-picked standout components across core categories
    "chat-app",
    "agent-activity",
    "ai-response",
    "prompt-input",
    "button",
    "3d-button",
    "hold-to-delete-button",
    "chrome-button",
    "combobox",
    "range-slider",
    "otp-input",
    "rich-text-editor",
    "dock",
    "animated-sidebar",
    "morphing-modal",
    "morphing-mega-menu",
    "tilt-card",
    "spotlight-card",
    "mac-os-folder-cards",
    "table",
    "line-chart",
    "treemap",
    "shader-background",
    "liquid-metal",
    "aurora-background",
    "dynamic-island",
    "kanban",
    "command-palette",
}


def resolve_relative_import(base_file: Path, specifier: str) -> Path:
    candidate = (base_file.parent / specifier).resolve()
    for suffix in ("", ".ts", ".tsx"):
        target = Path(f"{candidate}{suffix}")
        if target.is_file():
            return target.relative_to(ROOT.resolve())
    raise FileNotFoundError(f"Unresolved relative import '{specifier}' in {base_file}")


def collect_liquid_glass_closure(entry_rel: str) -> tuple[list[str], list[str]]:
    seen: list[str] = []
    queue: list[Path] = [Path(entry_rel)]
    packages: set[str] = set()
    stmt_re = re.compile(r"""(?:^|\n)\s*(?:import|export)\s+(?:type\s+)?(?:[\w*{}\s,]+\s+from\s+)?['"]([^'"]+)['"]""")
    dyn_re = re.compile(r"""\bimport\(\s*['"]([^'"]+)['"]\s*\)""")

    while queue:
        current = queue.pop(0)
        rel = str(current.as_posix())
        if rel in seen:
            continue
        seen.append(rel)
        text = (ROOT / current).read_text(encoding="utf-8")
        for spec in stmt_re.findall(text) + dyn_re.findall(text):
            if spec.startswith((".", "@/")):
                dep = (resolve_relative_import(ROOT / current, spec) if spec.startswith(".")
                       else resolve_relative_import(ROOT / "catalog.json", spec[2:]))
                dep_rel = str(dep.as_posix())
                if dep_rel not in seen:
                    queue.append(dep)
            else:
                pkg = "/".join(spec.split("/")[:2]) if spec.startswith("@") else spec.split("/")[0]
                packages.add(pkg)

    if "@ui-sdk/react" in packages:
        packages.add("@ui-sdk/core")
    if not packages:
        packages.add("react")

    util_files = seen[1:]
    return util_files, sorted(packages)


def build_updated_catalog(original: dict) -> dict:
    existing = original.get("components", {})
    valid_categories = {cat["slug"] for cat in CATEGORIES}
    lg_slugs = {spec["slug"] for spec in LIQUID_GLASS_SPECS}
    base_existing = {slug: entry for slug, entry in existing.items() if slug not in lg_slugs}

    missing_from_map = sorted(set(base_existing.keys()) - set(EXPLICIT_CATEGORY_MAP.keys()))
    extra_in_map = sorted(set(EXPLICIT_CATEGORY_MAP.keys()) - set(base_existing.keys()))
    if missing_from_map:
        raise ValueError(f"Unclassified existing components: {missing_from_map}")
    if extra_in_map:
        raise ValueError(f"Unknown slugs in EXPLICIT_CATEGORY_MAP: {extra_in_map}")

    updated_components: dict[str, dict] = {}
    for slug, entry in base_existing.items():
        new_entry = dict(entry)
        cat = EXPLICIT_CATEGORY_MAP[slug]
        if cat not in valid_categories:
            raise ValueError(f"Invalid category '{cat}' for '{slug}'")
        new_entry["category"] = cat
        if slug in FEATURED_SLUGS:
            new_entry["featured"] = True
        else:
            new_entry.pop("featured", None)
        updated_components[slug] = new_entry

    for spec in LIQUID_GLASS_SPECS:
        slug = spec["slug"]
        if slug in updated_components:
            raise ValueError(f"Slug collision on Liquid Glass component '{slug}'")
        entry_file = spec["entry"]
        preview_file = f"components/previews/liquid-glass/{slug}.preview.tsx"
        doc_path = f"references/liquid-glass/{slug}.md"
        for required in (entry_file, preview_file, doc_path):
            if not (ROOT / required).is_file():
                raise FileNotFoundError(f"Missing required Liquid Glass file: {required}")
        util_files, deps = collect_liquid_glass_closure(entry_file)
        updated_components[slug] = {
            "slug": slug,
            "name": spec["name"],
            "category": "liquid-glass",
            "verb": spec["verb"],
            "featured": True,
            "description": spec["description"],
            "dependencies": deps,
            "component_files": [entry_file],
            "util_files": util_files,
            "preview_files": [preview_file],
            "doc_path": doc_path,
        }

    return {
        "name": original.get("name", "motion-ui"),
        "description": original.get("description", ""),
        "repository": original.get("repository", "https://github.com/Rkj0123/motion-ui-skill"),
        "categories": CATEGORIES,
        "components": updated_components,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Recategorize Motion UI catalog into 12 categories.")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--check", action="store_true", help="Verify catalog.json matches expected 12-category layout.")
    mode.add_argument("--write", action="store_true", help="Write updated catalog.json.")
    args = parser.parse_args()

    original = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    updated = build_updated_catalog(original)
    counts = Counter(item["category"] for item in updated["components"].values())

    if len(updated["components"]) != len(EXPLICIT_CATEGORY_MAP) + len(LIQUID_GLASS_SPECS):
        raise AssertionError(f"Missing or duplicate component spec, got {len(updated['components'])}")
    if len(updated["categories"]) != 12:
        raise AssertionError(f"Expected 12 categories, got {len(updated['categories'])}")
    if counts["liquid-glass"] != len(LIQUID_GLASS_SPECS):
        raise AssertionError(f"Missing or duplicate liquid-glass spec, got {counts['liquid-glass']}")

    if args.check:
        if original != updated:
            print("catalog.json is out of date; run: python3 scripts/recategorize.py --write", file=sys.stderr)
            return 1
        print(f"recategorize check PASS ({len(updated['components'])} components across 12 categories)")
    else:
        CATALOG_PATH.write_text(json.dumps(updated, indent=2) + "\n", encoding="utf-8")
        print(f"Wrote catalog.json ({len(updated['components'])} components across 12 categories):")

    for cat in CATEGORIES:
        print(f"  {cat['slug']:<14} {counts[cat['slug']]:>3}  {cat['name']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
