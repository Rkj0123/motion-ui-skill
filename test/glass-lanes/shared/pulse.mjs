import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const window = new JSDOM('<div id="root"></div>').window;
for (const name of ["window", "document", "HTMLElement", "HTMLCanvasElement", "Element", "Node", "Event", "MouseEvent", "MutationObserver"]) {
  globalThis[name] = window[name];
}
window.matchMedia = query => ({ matches: query.includes("hover: hover"), addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.HTMLCanvasElement.prototype.getContext = () => ({ clearRect() {} });
globalThis.IntersectionObserver = globalThis.ResizeObserver = class {
  observe() {}
  disconnect() {}
};
globalThis.addEventListener = window.addEventListener.bind(window);
globalThis.removeEventListener = window.removeEventListener.bind(window);

const views = new Set();
const lights = [];
const drives = [];
const engine = {
  add: view => views.add(view),
  remove: view => views.delete(view),
  light: view => lights.push(view),
  drive: fn => drives.push(fn),
  wake() {},
};
const server = await createServer({
  root, configFile: false, appType: "custom", optimizeDeps: { noDiscovery: true, include: [] }, esbuild: { jsx: "automatic" },
  plugins: [{
    name: "test-glass-command",
    enforce: "pre",
    transform(code, id) {
      if (!id.endsWith("/components/liquid-glass/engine.ts")) return;
      return code.replace(/export function getGlassEngine\(\): GlassEngine \| null \{/, "$&\n  return globalThis.__testGlassEngine");
    },
  }],
  server: { middlewareMode: true, watch: null, hmr: false, ws: false },
});
globalThis.__testGlassEngine = engine;
const { act, createElement } = await import("react");
const { createRoot } = await import("react-dom/client");
const { GlassLayer } = await server.ssrLoadModule("/components/liquid-glass/glass-layer.tsx");
const mount = document.getElementById("root");
const app = createRoot(mount);
const h = createElement;
function render(pulse, disabled = false) {
  return act(() => app.render(h("div", null,
    h("button", { "data-glass-host": "", disabled }, h(GlassLayer, { material: "tinted", swell: false, pulse }), "Passive"),
    h("button", { "data-glass-host": "" }, h(GlassLayer, { material: "tinted", pulse }), "Active"),
  )));
}

try {
  await render("queued");
  const [passive, active] = views;
  assert.equal(views.size, 2);
  assert.equal(lights.length, 0, "initial state has no pulse");
  passive.canvas.parentElement.dispatchEvent(new window.Event("pointerdown"));
  assert.equal(passive.step(1 / 60, false), false, "passive glass ignores pointer pressure");
  await render("saved");
  assert.deepEqual(lights.map(v => v.button), [false, true], "the committed state cues both glass hosts");
  assert.equal(passive.step(1 / 60, false), false, "passive feedback keeps geometry still");
  assert.equal(passive.grow, 1);
  assert.equal(active.step(1 / 60, false), true);
  assert.ok(active.grow > 1);
  await render("failed");
  assert.equal(views.size, 2, "a second choice retargets both mounted surfaces");
  assert.ok(lights.at(-2) === passive && lights.at(-1) === active);
  assert.equal(active.step(1 / 60, true), false, "reduced motion ends the active geometry response");
  assert.equal(active.grow, 1);
  assert.equal(active.canvas.parentElement.style.getPropertyValue("--glass-bend"), "");
  await render("saved", true);
  assert.ok(lights.at(-1) === active);
  assert.equal(lights.filter(view => view === passive).length, 2, "disabled glass has no cue");
  const { GlassTiltCard } = await server.ssrLoadModule("/components/liquid-glass/glass-tilt-card.tsx");
  await act(() => app.render(h(GlassTiltCard, null, "Pass")));
  const card = mount.firstElementChild;
  const tiltHost = card.querySelector("[data-glass-host]");
  card.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 100 });
  let rectX = 0;
  tiltHost.getBoundingClientRect = () => ({ left: rectX, top: 0, width: 200, height: 100 });
  let measures = 0;
  tiltHost.addEventListener("glass-measure", () => measures++);
  const send = name => {
    const event = new window.MouseEvent(name, { bubbles: true, clientX: 190, clientY: 80 });
    Object.defineProperty(event, "pointerType", { value: "mouse" });
    card.dispatchEvent(event);
  };
  send("pointermove");
  assert.equal(drives.length, 1, "pointermove starts followGlass");
  rectX = 4;
  assert.equal(drives[0](1 / 60), true);
  assert.equal(measures, 1, "tilt motion dispatches glass-measure");
  while (drives[0](0.05)) {}
  send("pointercancel");
  assert.equal(drives.length, 2, "pointercancel restarts followGlass while springing back");
  rectX = 0;
  assert.equal(drives[1](1 / 60), true);
  assert.equal(measures, 2, "settle motion dispatches glass-measure");
  while (drives[1](0.05)) {}
  send("pointerout");
  assert.equal(drives.length, 3, "pointerleave restarts followGlass while springing back");
  console.log("PASS: passive optical cue, active swell, rapid updates, disabled, reduced motion and tilt followGlass");
} finally {
  await act(() => app.unmount());
  delete globalThis.__testGlassEngine;
  await server.close();
  window.close();
  assert.equal(views.size, 0, "unmount deregisters both surfaces");
}
