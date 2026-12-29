import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const server = await createServer({ root, configFile: false, esbuild: { jsx: "automatic" }, logLevel: "error",
  cacheDir: mkdtempSync(resolve(tmpdir(),"motion-ui-button-deps-")), resolve: { alias: { "@": root }, dedupe: ["react","react-dom"] },
  optimizeDeps: { noDiscovery: true, include: ["react","react-dom","react-dom/client","react/jsx-runtime","react/jsx-dev-runtime","motion/react","lucide-react","clsx","tailwind-merge"] },
  server: { host: "127.0.0.1", port: 0, hmr: false, watch: null },
});
await server.listen();
const port = server.httpServer.address().port;
let browser;
try {
  browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--enable-unsafe-swiftshader"] });
  for (const [mode, theme, width] of [["webgl","light",390],["fallback","dark",360],["reduced","light",768]]) {
    const context = await browser.newContext({ viewport: { width, height: 670 }, hasTouch: true,
      colorScheme: theme, reducedMotion: mode === "reduced" ? "reduce" : "no-preference" });
    if (mode === "fallback") await context.addInitScript(() => {
      const native = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
        return kind.startsWith("webgl") ? null : native.call(this, kind, ...args);
      };
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.stack||e.message));
    page.on("response", response => { if (response.status() >= 400) errors.push(response.status()+" "+response.url()); });
    await page.goto(`http://127.0.0.1:${port}/test/glass-lanes/buttons/harness.html?theme=${theme}`);
    const [a, b] = [page.getByRole("button").nth(0), page.getByRole("button").nth(1)];
    await a.waitFor({timeout:15000}).catch(async err => { throw Error([err.message, ...errors, await page.locator("body").innerText()].join("\n")); });
    if (mode === "webgl") await page.waitForSelector("[data-glass-ready]", {timeout:15000});
    if (mode === "fallback") assert.equal(await page.locator("[data-glass-ready]").count(),0);
    const widthBefore = (await a.boundingBox()).width;
    await a.focus(); await a.press("Space");
    assert.equal(await a.getAttribute("aria-pressed"),"true");
    assert.equal(await b.getAttribute("aria-pressed"),"false");
    assert(Math.abs((await a.boundingBox()).width - widthBefore) < 1);
    await a.tap();
    assert.equal(await a.getAttribute("aria-pressed"),"false");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),false);
    assert.deepEqual(errors, []);
    const timing = await page.evaluate(() => new Promise(resolve => {
      const gaps = []; let last = 0;
      function frame(t) {
        if (last) gaps.push(t-last); last=t;
        if (gaps.length === 36) return resolve(gaps.sort((x,y)=>x-y)[33]);
        requestAnimationFrame(frame);
      } requestAnimationFrame(frame);
    }));
    console.log(`${mode}/${theme}/${width}: keyboard, tap, independent state and fixed width PASS; idle frame p95 ${timing.toFixed(1)} ms.`);
    await context.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
