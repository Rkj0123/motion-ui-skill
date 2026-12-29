import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const dom = new JSDOM("<main></main>", { pretendToBeVisual: true });
const { window } = dom;
for (const name of ["window", "document", "HTMLElement", "HTMLCanvasElement", "Element", "SVGElement", "Node", "Event", "MouseEvent", "getComputedStyle", "requestAnimationFrame", "cancelAnimationFrame"]) {
  const value = window[name];
  globalThis[name] = /^get|^request|^cancel/.test(name) ? value.bind(window) : value;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let reduced = false;
window.HTMLCanvasElement.prototype.getContext = () => null;
window.matchMedia = query => Object.assign(new window.EventTarget(), {
  matches: reduced && query.includes("prefers-reduced-motion"), addListener() {}, removeListener() {},
});
const server = await createServer({
  root, configFile: false, appType: "custom", esbuild: { jsx: "automatic" },
  resolve: { alias: { "@": root } }, server: { middlewareMode: true, hmr: false, watch: null, ws: false },
});
const { act, createElement: h, createRef } = await import("react");
const { createRoot } = await import("react-dom/client");
const container = document.querySelector("main");
const app = createRoot(container);
const render = element => act(() => app.render(element));
const click = button => act(async () => { button.click(); });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const load = slug => server.ssrLoadModule("/components/liquid-glass/" + slug + ".tsx");
const clipboard = writeText => Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

try {
  const { GlassCopyButton } = await load("glass-copy-button");
  const { GlassLikeButton } = await load("glass-like-button");
  const { GlassFollowButton } = await load("glass-follow-button");
  for (reduced of [false, true]) {
    const args = { textToCopy: "glass", label: "Copy code", copiedLabel: "Code copied", showText: true, timeout: 45 };
    await render(h(GlassCopyButton, args));
    const copy = container.querySelector("button[data-glass-host]");
    assert.equal(copy.getAttribute("aria-label"), "Copy code");
    clipboard(async () => { throw new Error("denied"); });
    await click(copy);
    assert.equal(copy.getAttribute("aria-label"), "Copy code");
    let writes = 0;
    clipboard(async value => { assert.equal(value, "glass"); writes++; });
    await click(copy);
    await click(copy);
    assert.equal(writes, 2);
    assert.equal(copy.getAttribute("aria-label"), "Code copied");
    await act(() => wait(65));
    assert.equal(copy.getAttribute("aria-label"), "Copy code");

    let release;
    clipboard(() => new Promise(resolve => { release = resolve; }));
    await click(copy);
    await render(null);
    await act(() => release());
    assert.equal(container.children.length, 0);

    const btn = createRef();
    let calls = 0;
    await render(h("div", null,
      h(GlassLikeButton, { count: 31, ref: btn, onClick: () => calls++ }),
      h(GlassLikeButton, { count: 52, defaultLiked: true, disabled: true })));
    const [like, other] = container.querySelectorAll("button[data-glass-host]");
    assert.equal(like, btn.current);
    assert.equal(like.textContent, "31");
    await click(like);
    assert.equal(like.getAttribute("aria-pressed"), "true");
    assert.equal(like.getAttribute("aria-label"), "Liked");
    assert.equal(like.textContent, "32");
    assert.equal(like.querySelectorAll("i").length, reduced ? 0 : 6);
    await click(like);
    assert.equal(like.querySelectorAll("i").length, 0);
    assert.equal(like.textContent, "31");
    assert.equal(calls, 2);
    await click(other);
    assert.equal(other.getAttribute("aria-pressed"), "true");
    assert.equal(other.textContent, "52");

    await render(h(GlassFollowButton, {
      label: "Subscribe", followingLabel: "Subscribed", ref: btn, onClick: () => calls++,
    }));
    const follow = btn.current;
    for (const [pressed, label] of [["true", "Subscribed"], ["false", "Subscribe"], ["true", "Subscribed"]]) {
      await click(follow);
      assert.equal(container.querySelector("button[data-glass-host]"), follow);
      assert.equal(follow.getAttribute("aria-pressed"), pressed);
      assert.equal(follow.querySelector('span[aria-hidden="false"]').textContent, label);
    }
    assert.equal(calls, 5);
    await render(null);
  }
  console.log("PASS: glass action button fallback, clipboard success/failure/reset, reversible toggles, disabled, reduced motion, and isolated instances");
} finally {
  await act(() => app.unmount());
  await server.close();
  window.close();
}
