import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const dom = new JSDOM("<div id='root'></div>", { pretendToBeVisual: true });
const { window } = dom;
for (const name of ["window", "document", "HTMLElement", "HTMLCanvasElement", "Element", "SVGElement", "Node", "Event", "MouseEvent", "getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame"]) {
  const value = window[name];
  globalThis[name] = typeof value === "function" && /^get|^request|^cancel/.test(name) ? value.bind(window) : value;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.HTMLCanvasElement.prototype.getContext = () => null;
const queries = new Map();
window.matchMedia = query => {
  if (!queries.has(query)) {
    const result = new window.EventTarget();
    result.matches = query.includes("hover: hover") || (process.argv.includes("--reduce") && query.includes("prefers-reduced-motion"));
    result.addListener = listener => result.addEventListener("change", listener);
    result.removeListener = listener => result.removeEventListener("change", listener);
    queries.set(query, result);
  }
  return queries.get(query);
};

const server = await createServer({
  root, configFile: false, appType: "custom",
  esbuild: { jsx: "automatic" },
  resolve: { alias: { "@": root } },
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
});
const { createElement: h, act } = await import("react");
const { createRoot } = await import("react-dom/client");
const container = document.getElementById("root");
const app = createRoot(container);
const render = element => act(() => app.render(element));
const load = slug => server.ssrLoadModule("/components/liquid-glass/" + slug + ".tsx");
const host = () => container.querySelector("[data-glass-host]");

try {
  const { GlassAnimatedBadge } = await load("glass-animated-badge");
  // Simulate a persistent status surface receiving updates before its previous animation settles.
  let previousHost;
  const fallbackMaterials = new Set();
  for (const status of ["neutral", "info", "loading", "success", "warning", "danger"]) {
    await render(h(GlassAnimatedBadge, { status, size: "sm", "aria-label": status }, status));
    assert.ok(host(), status + " has a fallback without WebGL2");
    assert.ok(container.textContent.includes(status), status + " has a native label");
    assert.ok(container.querySelector('[aria-label="' + status + '"]'), "passes accessible attributes");
    if (previousHost) assert.equal(host(), previousHost, "the optical host survives a status change");
    fallbackMaterials.add([host().className, host().getAttribute("style")].join(" "));
    previousHost = host();
  }
  assert.equal(fallbackMaterials.size, 6, "each status changes the capsule material even without WebGL2");
  const custom = h("i", { "data-custom-icon": "" });
  await render(h(GlassAnimatedBadge, { status: "success", size: "md", icon: custom }, "Complete"));
  assert.ok(container.querySelector("[data-custom-icon]"));
  await render(h(GlassAnimatedBadge, { status: "success", showIcon: false, icon: custom }, "Complete"));
  assert.equal(container.querySelector("[data-custom-icon]"), null);

  const { GlassTiltCard } = await load("glass-tilt-card");
  let clicks = 0;
  const action = h("button", { onClick: () => clicks++ }, "Open pass");
  await render(h(GlassTiltCard, { glare: false }, action));
  assert.ok(host());
  await act(() => container.querySelector("button").click());
  assert.equal(clicks, 1, "children keep their own actions");
  const target = container.firstElementChild;
  const face = host().parentElement;
  target.getBoundingClientRect = () => ({ x: 0, y: 0, left: 0, top: 0, width: 200, height: 100, right: 200, bottom: 100 });
  const send = (name, pointerType) => {
    const event = new window.MouseEvent(name, { bubbles: true, clientX: 195, clientY: 90 });
    Object.defineProperty(event, "pointerType", { value: pointerType });
    target.dispatchEvent(event);
  };
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const atRest = () => ["", "none"].includes(face.style.transform);
  send("pointermove", "touch");
  await delay(60);
  assert.ok(atRest(), "touch does not tilt");
  send("pointermove", "mouse");
  if (process.argv.includes("--reduce")) {
    await delay(60);
    assert.ok(atRest(), "reduced motion keeps the pane still");
  } else {
    for (let i = 0; i < 40 && atRest(); i++) await delay(20);
    assert.ok(!atRest(), "a mouse at the edge tilts the pane");
    send("pointercancel", "mouse");
    for (let i = 0; i < 100 && !atRest(); i++) await delay(20);
    assert.ok(atRest(), "pointer cancellation settles the pane");
  }
  const { GlassAnimatedBadgePreview } = await server.ssrLoadModule("/components/previews/liquid-glass/glass-animated-badge.preview.tsx");
  await render(h("div", null, h(GlassAnimatedBadgePreview), h(GlassAnimatedBadgePreview)));
  const [first, second] = container.querySelectorAll('[aria-label="Export status"]');
  const button = (group, name) => [...group.querySelectorAll("button")].find(node => node.textContent.trim() === name || node.getAttribute("aria-label") === name);
  assert.equal(first.querySelectorAll("button").length, 6);
  await act(() => button(first, "Failed").click());
  assert.equal(container.querySelectorAll('[role="status"]')[0].textContent, "Failed");
  assert.equal(button(first, "Failed").getAttribute("aria-pressed"), "true");
  assert.equal(button(second, "Exporting").getAttribute("aria-pressed"), "true", "two demos are independent");
  console.log("PASS: no-WebGL2 fallback, status updates, icon overrides, nested actions and pointer behavior", process.argv.includes("--reduce") ? "(reduced motion)" : "(normal motion)");
} finally {
  await act(() => app.unmount());
  await server.close();
  window.close();
}
