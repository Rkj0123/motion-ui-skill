import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM, VirtualConsole } from "jsdom";
import ts from "typescript";

const errors = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on("jsdomError", error => errors.push(error.message));
const { window } = new JSDOM('<button><canvas></canvas></button>', { virtualConsole });
for (const key of ["window", "document", "Node", "Element", "HTMLElement", "MutationObserver", "getComputedStyle"]) {
  globalThis[key] = key === "getComputedStyle" ? window[key].bind(window) : window[key];
}

// Exercise the actual engine and host styles with a deterministic clock.
// The context fixture supports scheduling and layout only.
const graphicsContext = new Proxy({}, {
  get: (_, property) => /^[A-Z_\d]+$/.test(property)
    ? 1
    : () => property === "getProgramParameter" ? true : {},
});
window.HTMLCanvasElement.prototype.getContext = mode => mode === "webgl2" ? graphicsContext : {};
const reduced = Object.assign(new window.EventTarget(), { matches: false });
window.matchMedia = query => query.includes("reduced-motion") ? reduced : new window.EventTarget();
let frameId = 0;
let timestamp = 0;
const frames = new Map();
globalThis.requestAnimationFrame = callback => {
  frames.set(++frameId, callback);
  return frameId;
};
function step() {
  const pending = [...frames.values()];
  frames.clear();
  timestamp += 1000 / 60;
  for (const draw of pending) draw(timestamp);
}
function settle() {
  for (let i = 0; i < 240 && frames.size; i++) step();
  assert.equal(frames.size, 0, "the engine goes idle when settled");
}
function preferReducedMotion(matches) {
  reduced.matches = matches;
  reduced.dispatchEvent(new window.Event("change"));
}

const file = new URL("../../../components/liquid-glass/engine.ts", import.meta.url);
const { outputText } = ts.transpileModule(await readFile(file, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const moduleSource = outputText + "\n//# sourceURL=glass-engine-under-test.js";
const { getGlassEngine } = await import("data:text/javascript;base64," + Buffer.from(moduleSource).toString("base64"));
const engine = getGlassEngine();
assert.ok(engine);
const host = document.querySelector("button");
Object.defineProperties(host, { offsetWidth: { value: 120 }, offsetHeight: { value: 40 } });
host.getBoundingClientRect = () => {
  const x = parseFloat(host.style.translate) || 0;
  return { left: x, right: x + 120, top: 0, bottom: 40, width: 120, height: 40 };
};

let hovered = true;
let lenses = 0;
const view = {
  canvas: host.firstElementChild, ctx: { clearRect() {} },
  dirty: true, visible: true, grow: 1, pull: true,
  step(_, still) {
    view.grow = hovered && !still ? 1.06 : 1;
    return false;
  },
  lens() { lenses++; return null; },
  drawn() {}, lost() {},
};

try {
  engine.add(view);
  settle();
  assert.equal(host.style.scale, "1.0600", "initial hover has settled while the engine sleeps");
  const before = lenses;
  preferReducedMotion(true);
  step();
  assert.equal(host.style.scale, "", "reduced motion clears a settled hover without pointer input");
  assert.ok(lenses > before, "the change redraws at the new geometry");
  settle();

  hovered = false;
  preferReducedMotion(false);
  settle();
  const pointer = (type, x) => {
    const event = new window.MouseEvent(type, { bubbles: true, button: 0, clientX: x, clientY: 20 });
    Object.defineProperties(event, { pointerId: { value: 1 }, pointerType: { value: "mouse" } });
    host.dispatchEvent(event);
  };
  pointer("pointerdown", 60);
  pointer("pointermove", 175);
  for (let i = 0; i < 6; i++) step();
  assert.equal(view.held, true);
  assert.notEqual(host.style.translate, "", "the held host follows the pointer");
  preferReducedMotion(true);
  step();
  assert.equal(view.held, false, "the active pull is canceled");
  assert.equal(host.style.translate, "");
  assert.equal(host.style.scale, "");
  preferReducedMotion(false);
  pointer("pointermove", 190);
  settle();
  assert.equal(host.style.translate, "", "restoring motion cannot revive the former pull");
  pointer("pointerup", 190);
  pointer("pointerdown", 60);
  pointer("pointermove", 175);
  step();
  assert.notEqual(host.style.translate, "", "the next gesture can pull normally");
  assert.deepEqual(errors, [], "pointer listeners run without errors");
  console.log("PASS: reduced motion wakes an idle engine, redraws, cancels an active pull, and accepts the next gesture");
} finally {
  engine.remove(view);
  window.close();
}
