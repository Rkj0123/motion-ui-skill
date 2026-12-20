import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { build } from "esbuild";
import tailwind from "tailwindcss";
import postcss from "postcss";
import config from "../../../tailwind.config.js";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const read = path => readFileSync(resolve(root, path), "utf8");
const base = process.env.BG_SNAPSHOT_BASE || "26e1de577782873e8525d63c22b1305f75183079";
const historical = execFileSync("git", ["show", `${base}:components/liquid-glass/dom-snapshot.ts`], { cwd: root, encoding: "utf8" });
const current = read("components/liquid-glass/dom-snapshot.ts");
const original = JSON.parse(read("catalog.json")).components;
const slugs = Object.keys(JSON.parse(read("data/liquid-glass-adaptations.json"))).filter(s => original[s].category === "backgrounds");
assert.equal(slugs.length, 32);
const records = slugs.map(s => {
  const glass = read(`components/liquid-glass/glass-${s}.tsx`);
  const [, code, cut, side] = glass.match(/createGlassBackground\((\w+), "\w+", "(\w+)", "(\w+)"\)/);
  return { slug: s, code, cut, side, path: original[s].component_files[0] };
});
const scan = `
import React from "react";import {createRoot} from "react-dom/client";import {flushSync} from "react-dom";
import {drawDom as before} from "old-snapshot";import {drawDom as after} from "@/components/liquid-glass/dom-snapshot";
${records.map(r => `import {${r.code}} from "@/${r.path}";`).join("\n")}
const paints={before,after};
const arts={${records.map(r=>JSON.stringify(r.slug)+":"+r.code).join(",")}};
const app=createRoot(document.querySelector("main"));
window.art=s=>{const A=arts[s];flushSync(()=>app.render(<A key={s} style={{width:320,height:192}}/>));};
window.sample=async function(imageData, mode, scale=1) {
  const art=document.querySelector("main > div"), bounds=art.getBoundingClientRect();
  const img=new Image();img.src=imageData;await img.decode();
  const x=62,y=29,w=196,h=137;
  const canvas=document.createElement("canvas");canvas.width=w*scale;canvas.height=h*scale;
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  ctx.scale(scale,scale);ctx.drawImage(img,x,y,w,h,0,0,w,h);
  const native=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  const times=[];
  for(let i=0;i<7;i++) {
    ctx.clearRect(0,0,w,h);
    const start=performance.now();
    paints[mode](ctx,art,{origin:{left:bounds.left+x,top:bounds.top+y},region:{left:bounds.left+x,top:bounds.top+y,right:bounds.left+x+w,bottom:bounds.top+y+h}});
    ctx.getImageData(0,0,1,1);
    times.push(performance.now()-start);
  }
  const draw=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  let mean=0;const stats=[];
  for(let i=0;i<native.length;i+=4) {
    const d=Math.abs(draw[i]-native[i])+Math.abs(draw[i+1]-native[i+1])+Math.abs(draw[i+2]-native[i+2]);
    mean+=d/3;stats.push(d/3);
  }
  stats.sort((a,b)=>a-b);times.sort((a,b)=>a-b);
  return {mae:+(mean/stats.length).toFixed(2),p95:+stats[Math.floor(stats.length*.95)].toFixed(2),paintMs:+times[3].toFixed(2),p95PaintMs:+times[6].toFixed(2),png:canvas.toDataURL("image/png").split(",")[1]};
};`;
const externalPath = resolve(root, "components/liquid-glass");
const b = await build({ stdin: { contents: scan, sourcefile: "sample.tsx", resolveDir: root, loader: "tsx" }, bundle: true, write: false, jsx: "automatic",
  alias: { "@": root }, define: { "process.env.NODE_ENV": '"production"' }, plugins: [{ name: "old-dom-paint",
    setup(build) { build.onResolve({ filter: /^old-snapshot$/ }, () => ({ path: "old.ts", namespace: "ref" })); build.onLoad({ filter: /.*/, namespace: "ref" }, () => ({ contents: historical, loader: "ts", resolveDir: externalPath })); } }] });
const css=(await postcss([tailwind({...config,content:[resolve(root,"components/background-{gradient,pattern}/*.tsx")]})]).process("@tailwind base;@tailwind components;@tailwind utilities;",{from:undefined})).css;
const out = process.env.BG_OUT || join(tmpdir(), "mui-bg-optical");
mkdirSync(out, { recursive: true });
const backend = process.env.BG_RENDERER === "metal" ? "metal" : "swiftshader";
const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=" + backend, ...(backend === "swiftshader" ? ["--enable-unsafe-swiftshader"] : [])] });
try {
  const page=await browser.newPage({ viewport:{width:390,height:640},reducedMotion:"reduce" });
  await page.setContent("<main></main>"); await page.addStyleTag({content:css}); await page.addScriptTag({content:b.outputFiles[0].text});
  const renderer=await page.evaluate(()=>{const gl=document.createElement("canvas").getContext("webgl2");if(!gl)return null;const info=gl.getExtension("WEBGL_debug_renderer_info");const value=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER);gl.getExtension("WEBGL_lose_context")?.loseContext();return value;});
  const report={base, renderer, current:createHash("sha256").update(current).digest("hex"),browser:browser.version(),samples:{},routes:{}};
  for(const {slug,cut,side} of records) {
    await page.evaluate(s=>window.art(s),slug);
    const png=await page.locator("main>div").screenshot();
    const uri="data:image/png;base64,"+png.toString("base64");
    report.samples[slug]={cut,side};
    for(const mode of ["before","after"]) {
      const {png:shot,...metrics}=await page.evaluate(([img,m])=>window.sample(img,m),[uri,mode]);
      report.samples[slug][mode]=metrics;
      if(["aurora-background","line-grid-pattern","dark-rose-noir-background"].includes(slug)) {
        writeFileSync(join(out,slug+"-"+mode+".png"),Buffer.from(shot,"base64"));
        writeFileSync(join(out,slug+"-native.png"),png);
      }
    }
    if(slug==="aurora-background") {
      const {png:_,...metrics}=await page.evaluate(img=>window.sample(img,"after",2),uri);
      report.auroraAt2x=metrics;
    }
  }
  writeFileSync(join(out,"optical.json"),JSON.stringify(report,null,2));
  console.log(JSON.stringify({renderer,aurora:report.samples["aurora-background"],line:report.samples["line-grid-pattern"],auroraAt2x:report.auroraAt2x},null,2));
  if(process.env.BG_SCRATCH) {
    const live=await browser.newPage({viewport:{width:390,height:844}});live.setDefaultTimeout(30000);
    const exceptions=[];live.on("pageerror",e=>exceptions.push(e.message));
    for(const slug of ["glass-v-prism","glass-aurora-background"]) {
      await live.goto(process.env.BG_SCRATCH+"/c/liquid-glass/"+slug, {waitUntil:"domcontentloaded"});
      const selector=slug==="glass-v-prism"?"[data-prism-angle]":"[data-slot='aurora-background'] [data-glass-host]";
      const target=live.locator(selector).first();await target.waitFor({state:"attached"});await target.scrollIntoViewIfNeeded();
      if(slug==="glass-v-prism"){const before=await target.getAttribute("aria-valuenow");await target.focus();await live.keyboard.press("ArrowRight");assert.notEqual(await target.getAttribute("aria-valuenow"),before);}
      else await live.waitForFunction(()=>!!document.querySelector("[data-slot='aurora-background'] [data-glass-ready]"));
      await live.waitForTimeout(450);const box=await target.boundingBox();assert.ok(box?.width>10 && box?.height>10);
      await live.screenshot({path:join(out,"route-"+slug+".png")});report.routes[slug]={box, overflow:await live.evaluate(()=>document.documentElement.scrollWidth>innerWidth), exceptions:[...exceptions]};
      assert.equal(report.routes[slug].overflow,false);assert.deepEqual(exceptions,[]);
    }
    writeFileSync(join(out,"optical.json"),JSON.stringify(report,null,2));
    console.log("PASS: 2 directly synced component routes");
  }
  assert.ok(report.samples["aurora-background"].after.mae<report.samples["aurora-background"].before.mae*.5,"blur capture must materially improve");
  assert.ok(report.samples["line-grid-pattern"].after.mae<=report.samples["line-grid-pattern"].before.mae+.1,"unfiltered control regressed");
} finally {await browser.close();}
