import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { chromium } from "@playwright/test";
import postcss from "postcss";
import tailwind from "tailwindcss";
import tailwindConfig from "../../../tailwind.config.js";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const file = p => readFileSync(resolve(root, p), "utf8");
const catalogue = JSON.parse(file("catalog.json")).components;
const baseline = Object.keys(JSON.parse(file("data/liquid-glass-adaptations.json"))).filter(s => catalogue[s].category === "backgrounds");
const newEntries = JSON.parse(file("data/liquid-glass-lanes/backgrounds.json"));
const all = [...baseline, ...Object.keys(newEntries)];
assert.equal(baseline.length, 32); assert.equal(all.length, 42);
const profiles = Object.fromEntries(baseline.map(s => {
  const src = file(`components/liquid-glass/glass-${s}.tsx`);
  const [, source, name, cut, placement] = src.match(/createGlassBackground\((\w+), "(\w+)", "(\w+)", "(\w+)"\)/) ?? [];
  assert.ok(source && name && cut && placement, s);
  assert.ok(src.includes(catalogue[s].component_files[0].replace("components/", "@/components/").replace(/\.tsx$/, "")), s);
  return [s, { name, cut, placement }];
}));
const names = Object.fromEntries(all.map(s => [s, newEntries[s]?.export ?? profiles[s].name]));
const imports = all.map(s => `import {${names[s]}Preview} from "@/components/previews/liquid-glass/glass-${s}.preview";` +
  (baseline.includes(s) ? `import {${names[s]}} from "@/components/liquid-glass/glass-${s}";` : "")).join("\n");
const application = `
import React from "react";import {createRoot} from "react-dom/client";import {flushSync} from "react-dom";
import {prismRay} from "@/components/liquid-glass/lanes/backgrounds/prism-ray";
import {GlassShaderBackground} from "@/components/liquid-glass/glass-shader-background";
import {GlassLiquidMetalButton} from "@/components/liquid-glass/glass-liquid-metal";
${imports}
const previews={${all.map(s => JSON.stringify(s) + ":" + names[s] + "Preview").join(",")}};
const original={${baseline.map(s => JSON.stringify(s) + ":" + names[s]).join(",")}};
const app=createRoot(document.querySelector("main"));
window.show=(name,fixture=false)=>{const C=(fixture?original:previews)[name];
window.seen={ref:null,action:0,move:0};
flushSync(()=>app.render(fixture?<C key={name} className="h-48 w-full min-w-0 rounded-3xl" ref={node=>{window.seen.ref=node}} onPointerMove={()=>window.seen.move++}><button type="button" onClick={()=>window.seen.action++}>Foreground</button></C>:<C key={name}/>));};
window.pair=s=>{const C=previews[s];flushSync(()=>app.render(<><section data-instance="left"><C/></section><section data-instance="right"><C/></section></>));};
window.contracts=()=>{window.clicked={field:0,child:0,button:0,link:0};
flushSync(()=>app.render(<><GlassShaderBackground aria-label="Shader artwork" data-focus-test="" tabIndex={0} id="field" onClick={()=>window.clicked.field++} variant="waves" height={120}><button type="button" onClick={()=>window.clicked.child++}>Field child</button></GlassShaderBackground>
<GlassLiquidMetalButton onClick={()=>window.clicked.button++}>Save metal</GlassLiquidMetalButton>
<GlassLiquidMetalButton href="#somewhere" disabled onClick={()=>window.clicked.link++}>Disabled metal link</GlassLiquidMetalButton></>));};
window.rays=()=>{let count=0;for(let a=0;a<360;a+=.5)for(const n of [1,1.33,1.5,2.4]){const line=prismRay(a,n);if(line.length<3||line.flat().some(x=>!Number.isFinite(x)))return [a,n,line];count++}return count;};
`;
const modules = resolve(root, "node_modules");
const opt = process.env.SHADER_HOST ? [resolve(process.env.SHADER_HOST, "node_modules")] : [];
const bundle = await build({ stdin: { contents: application, resolveDir: root, sourcefile: "backgrounds-test.tsx", loader: "tsx" }, jsx: "automatic", bundle: true, write: false, format: "iife",
  define: { "process.env.NODE_ENV": '"production"' }, alias: { "@": root, react: resolve(modules, "react"), "react-dom": resolve(modules, "react-dom") }, nodePaths: opt, logLevel: "error" });
const componentContent = [
  "components/liquid-glass/{glass-*,background-optic,glass-layer}.{ts,tsx}", "components/background-{gradient,pattern}/*.tsx",
  "components/previews/liquid-glass/*.preview.tsx", "components/craft/{glyph-matrix,shooting-stars,morphing-blob}.tsx",
].map(x => resolve(root, x));
const css = (await postcss([tailwind({ ...tailwindConfig, content: componentContent })]).process("@tailwind base;@tailwind components;@tailwind utilities;", { from: undefined })).css;
const fixtureCSS = `html{--background:0 0% 100%;--foreground:220 20% 12%;--muted-foreground:215 15% 35%;--muted:215 18% 90%;--card:0 0% 100%;--card-foreground:220 20% 12%;--border:215 12% 80%;--radius:1rem;color:hsl(var(--foreground));background:hsl(var(--background));font-family:system-ui}html[data-theme=dark]{--background:220 18% 12%;--foreground:210 20% 95%;--muted-foreground:212 13% 72%;--muted:220 14% 25%;--card:218 17% 16%;--card-foreground:210 20% 95%;--border:215 12% 42%;color-scheme:dark}html[data-theme=ios]{--background:229 35% 97%;--card:225 40% 99%;--foreground:229 18% 20%;--border:226 20% 80%;--muted:226 20% 91%}main{width:calc(100% - 96px);max-width:600px;margin:30px auto}*{box-sizing:border-box}`;
const output = process.env.BG_OUT || join(tmpdir(), "mui-glass-bg-audit");
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const report = { browser: browser.version(), modes: {}, baseline: profiles, layouts: [], prismCases: 0 };
try {
  for (const mode of (process.env.BG_MODES || "gpu,fallback,reduced").split(",")) {
    const context = await browser.newContext({ viewport: { width: 390, height: 720 }, reducedMotion: mode === "reduced" ? "reduce" : "no-preference" });
    if (mode === "fallback") await context.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) { return kind.startsWith("webgl") ? null : original.call(this, kind, ...args); };
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setContent('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><main></main>');
    await page.addStyleTag({ content: css + fixtureCSS });
    await page.addScriptTag({ content: bundle.outputFiles[0].text });
    await page.waitForFunction(() => typeof window.show === "function");
    report.prismCases = await page.evaluate(() => window.rays()); assert.equal(report.prismCases, 2880);
    const frame = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const show = async (s, fixture = false) => { await page.evaluate(([slug, f]) => window.show(slug, f), [s, fixture]); await frame(); };
    const checks = [];
    for (const s of baseline) {
      await show(s, true);
      const host = page.locator("[data-glass-host]").first(), box = await host.boundingBox();
      assert.ok(box.width > 10 && box.height > 10, mode + ":" + s);
      if (mode === "gpu") await page.waitForSelector("[data-glass-ready]", { state: "attached" });
      if (mode === "fallback") assert.equal(await page.locator("[data-glass-ready]").count(), 0);
      const shape = await page.evaluate(() => {
        const e = window.seen.ref, host = e.querySelector("[data-glass-host]"), btn = e.querySelector("button");
        const b = e.getBoundingClientRect();
        e.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: b.left + b.width * .85, clientY: b.top + b.height * .8, pointerType: "mouse" }));
        btn.click();
        return { slot: e.dataset.slot, passed: window.seen.action === 1 && window.seen.move >= 1 && !host.contains(btn) && !!host.closest("[aria-hidden=true]") };
      });
      assert.deepEqual(shape, { slot: s, passed: true }, mode + ":" + s);
      if (mode === "reduced") assert.ok(["none", ""].includes(await host.evaluate(e => e.style.transform)));
      if (mode === "gpu" && ["rain-prism-background", "line-grid-pattern", "aurora-background"].includes(s)) {
        await page.waitForFunction(() => { const t = document.querySelector("[data-glass-host]").style.transform; return t && t !== "none"; });
        await page.screenshot({ path: join(output, s + ".png") });
      }
      checks.push(s);
    }
    for (const s of Object.keys(newEntries)) {
      await show(s);
      if (mode === "gpu" && ["organic-shimmer", "depth-corridor", "glyph-matrix", "shooting-stars"].includes(s)) {
        await page.waitForSelector("[data-glass-ready]", { state: "attached" });
      }
      if (s === "shader-background") {
        await page.getByRole("combobox").selectOption("voronoi"); assert.equal(await page.locator("[data-glass-shader]").getAttribute("data-flutes"), "3");
        if (mode === "gpu") await page.waitForSelector("[data-shader-field] canvas"); else if (mode === "fallback") assert.equal(await page.locator("[data-shader-field] canvas").count(), 0);
      } else if (s === "organic-shimmer") {
        assert.equal(await page.locator("[data-shimmer-caustic]").evaluate(e => getComputedStyle(e).animationName === "none"), mode === "reduced");
      } else if (s === "depth-corridor") {
        await page.getByRole("button", { name: "Next layer" }).click();
        assert.equal(await page.locator("[data-focus=clear]").getAttribute("data-depth-panel"), "1");
        await page.getByRole("region").focus(); await page.keyboard.press("ArrowRight");
        assert.equal(await page.locator("[data-focus=clear]").getAttribute("data-depth-panel"), "2"); assert.equal(await page.getByRole("button", { name: "Next layer" }).isDisabled(), true);
      } else if (s === "glyph-matrix") {
        const b = await page.locator("[data-glyph-surface]").boundingBox();
        await page.mouse.move(b.x + b.width * .73, b.y + b.height * .45);
        assert.equal(await page.locator("[data-glyph-reader]").getAttribute("data-column") !== null, mode !== "reduced");
        await page.getByRole("button", { name: "Pause / resume rain" }).click();
        const rain = page.locator("[data-glyph-surface] > canvas"), image = () => rain.evaluate(c => c.toDataURL());
        await frame(); const frozen = await image(); await frame(); assert.equal(await image(), frozen, "rain must stay at the same position on pause");
        await page.getByRole("button", { name: "Reset streams" }).click(); await page.getByRole("button", { name: "Pause / resume rain" }).click();
        assert.equal(await page.locator("[data-glyph-reader]").getAttribute("data-column"), null);
      } else if (s === "meteors") {
        assert.equal((await page.locator("animateTransform").count()) > 0, mode !== "reduced");
        assert.equal(await page.locator("[data-meteor-transmission] use").count(), 2);
      } else if (s === "morphing-blob") {
        const b = await page.locator("[data-glass-blob]").boundingBox(); await page.mouse.move(b.x + b.width * .75, b.y + b.height * .7); await frame();
        const t = await page.locator("[data-blob-body]").evaluate(e => e.style.transform);
        assert.equal(t === "translate(0px, 0px)", mode === "reduced", "blob " + t);
      } else if (s === "shooting-stars") {
        const sky = page.getByRole("button", { name: "Launch a shooting star" }); await sky.focus(); await page.keyboard.press("Enter");
        assert.equal(await page.locator("[data-sky-objective]").getAttribute("data-impact"), mode === "reduced" ? "0" : "1");
      } else if (s === "speed-warp") {
        await page.getByRole("slider").focus(); await page.keyboard.press("ArrowRight");
        assert.equal(await page.locator("[data-warp-lens]").getAttribute("data-warp-speed"), "10");
        await page.getByRole("button", { name: "Pause" }).click();
        const pic = () => page.locator("[data-warp-lens] canvas").evaluate(e => e.toDataURL());
        await frame(); const still = await pic(); await frame(); assert.equal(await pic(), still, "paused field changed");
      } else if (s === "v-prism") {
        const prism = page.getByRole("slider"), beam = page.locator("[data-prism-ray='0']"), before = await beam.getAttribute("points");
        await prism.focus(); await page.keyboard.press("ArrowRight"); assert.equal(await prism.getAttribute("aria-valuenow"), "5");
        assert.notEqual(await beam.getAttribute("points"), before);
        const b = await prism.boundingBox(); await page.mouse.move(b.x+b.width*.25,b.y+b.height*.85); await page.mouse.down(); await page.mouse.up(); await frame();
        assert.notEqual(await beam.getAttribute("points"), before);
      } else if (s === "liquid-metal") {
        await page.getByRole("button", { name: "Copper tint" }).click();
        if (mode === "gpu") await page.waitForSelector("[data-metal-shear] canvas"); else if (mode === "fallback") assert.equal(await page.locator("[data-metal-shear] canvas").count(), 0);
        const metal = page.locator("[data-metal-shear]");
        await metal.evaluate(el => {
          const b = el.getBoundingClientRect();
          for (const pos of [.1, .85]) el.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerType: "mouse", clientX: b.left + b.width * pos, clientY: b.top + 30 }));
        });
        await frame(); assert.equal(await metal.getAttribute("data-metal-shear") !== "0", mode !== "reduced");
      }
      if (mode === "gpu" && ["glyph-matrix", "v-prism", "speed-warp"].includes(s)) { await show(s); await page.waitForTimeout(300); }
      if (mode === "gpu") await page.locator("main").screenshot({ path: join(output, s + ".png") });
      checks.push(s);
    }
    await page.evaluate(()=>window.contracts()); await frame();
    await page.getByText("Field child", {exact:true}).click();
    await page.getByRole("button",{name:"Save metal"}).focus(); await page.keyboard.press("Enter");
    assert.equal(await page.locator("[data-focus-test]").getAttribute("aria-label"),"Shader artwork");
    const disabled=page.locator("a[aria-disabled=true]");
    assert.equal(await disabled.getAttribute("href"),null);
    await disabled.evaluate(e=>e.click());
    assert.deepEqual(await page.evaluate(()=>window.clicked),{field:1,child:1,button:1,link:0});
    for (const slug of Object.keys(newEntries)) {
      await page.evaluate(s=>window.pair(s),slug); await frame();
      const ids=await page.locator("main [id]").evaluateAll(nodes=>nodes.map(n=>n.id));
      assert.equal(new Set(ids).size,ids.length,mode+":"+slug+" duplicate SVG IDs");
      const right=page.locator("[data-instance=right]");
      if(slug==="v-prism"){await page.locator("[data-instance=left] [role=slider]").focus();await page.keyboard.press("ArrowRight");assert.equal(await right.getByRole("slider").getAttribute("aria-valuenow"),"0");}
      if(slug==="depth-corridor"){await page.locator("[data-instance=left]").getByRole("button",{name:"Next layer"}).click();assert.equal(await right.locator("[data-focus=clear]").getAttribute("data-depth-panel"),"0");}
    }
    report.modes[mode] = { entries: checks.length, isolatedPairs:10, errors };
    assert.deepEqual(errors, [], mode);
    if (mode === "fallback") {
      for (const width of [360, 390, 768, 1280]) {
        await page.setViewportSize({ width, height: 780 });
        for (const theme of ["light", "dark", "ios"]) {
          await page.evaluate(t => document.documentElement.dataset.theme = t, theme);
          for (const s of all) {
            await show(s);
            const fits = await page.evaluate(() => {
              const main = document.querySelector("main"), panel = main.firstElementChild, b = panel.getBoundingClientRect(), m = main.getBoundingClientRect();
              return b.width > 1 && b.height > 1 && b.left >= m.left - 1 && b.right <= m.right + 1 && document.documentElement.scrollWidth <= innerWidth;
            });
            assert.ok(fits, [s, width, theme].join("/"));
          }
          report.layouts.push([width, theme, all.length]);
        }
      }
    }
    writeFileSync(join(output, mode + ".json"), JSON.stringify({ mode, passed: checks, errors, layouts: report.layouts, browser: report.browser }, null, 2));
    console.log("PASS", mode, checks.length, "background entries");
    await context.close();
  }
  writeFileSync(join(output, "report.json"), JSON.stringify(report, null, 2));
  console.log("PASS", report.prismCases, "ray cases;", report.layouts.length * all.length, "preview layouts. Evidence:", output);
} finally { await browser.close(); }
