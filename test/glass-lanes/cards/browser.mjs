import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { build } from "esbuild";
import postcss from "postcss";
import tailwind from "tailwindcss";
import cssConfig from "../../../tailwind.config.js";

const root=fileURLToPath(new URL("../../../",import.meta.url)), read=p=>readFileSync(resolve(root,p),"utf8");
const entries=JSON.parse(read("data/liquid-glass-lanes/cards.json")), selected=(process.env.CARD_SLUGS||Object.keys(entries).join(",")).split(",");
const host=process.env.SHOWCASE_HOST?resolve(process.env.SHOWCASE_HOST):null;
const out=process.env.CARD_OUT||join(tmpdir(),"mui-card-audit");mkdirSync(out,{recursive:true});
const imports=selected.map(k=>`import {${entries[k].export}Preview} from "@/components/previews/liquid-glass/${entries[k].slug}.preview";`).join("\n");
const jsx=`import React from "react";import {createRoot} from "react-dom/client";import {flushSync} from "react-dom";${imports}
const all={${selected.map(k=>JSON.stringify(k)+":"+entries[k].export+"Preview").join(",")}};const root=createRoot(document.querySelector("main"));
window.show=(s,pair=false)=>{const C=all[s];flushSync(()=>root.render(<React.Fragment key={s+pair}><section data-one=""><C/></section>{pair&&<section data-two=""><C/></section>}</React.Fragment>));};`;
const modules=resolve(root,"node_modules");
const contents=await build({stdin:{contents:jsx,sourcefile:"card-browser.tsx",resolveDir:root,loader:"tsx"},jsx:"automatic",bundle:true,write:false,outfile:"cards.js",format:"iife",define:{"process.env.NODE_ENV":'"production"'},
  alias:{"@":root,react:resolve(modules,"react"),"react-dom":resolve(modules,"react-dom")},nodePaths:host?[resolve(host,"node_modules")]:[],logLevel:"error",loader:{".png":"dataurl",".jpg":"dataurl",".webp":"dataurl",".svg":"dataurl"}});
const js=contents.outputFiles.find(x=>x.path.endsWith(".js")).text, modulesCss=contents.outputFiles.find(x=>x.path.endsWith(".css"))?.text||"";
const css=(await postcss([tailwind({...cssConfig,content:[resolve(root,"components/**/*.{ts,tsx}")]})]).process("@tailwind base;@tailwind components;@tailwind utilities;",{from:undefined})).css;
const tokens=`html{--background:0 0% 100%;--foreground:220 20% 12%;--muted-foreground:215 15% 35%;--muted:215 18% 90%;--card:0 0% 100%;--card-foreground:220 20% 12%;--border:215 12% 80%;--surface:#fff;--surface-raised:#fbfbfc;--surface-muted:#f2f3f3;--text-secondary:#45525e;--radius:1rem;--radius-panel:16px;--radius-surface:20px;--radius-pill:99px;--space-3:12px;--space-4:16px;--space-5:20px;--space-6:24px;--space-8:32px;--text-lg:1.12rem;--text-sm:.875rem;--text-xs:.75rem;font-family:system-ui;color:#17212b;background:#fff}html[data-theme=dark]{--background:220 16% 12%;--foreground:200 11% 94%;--card:220 12% 17%;--card-foreground:210 14% 93%;--border:218 10% 39%;--muted:221 10% 25%;--muted-foreground:218 10% 73%;--surface:#25272a;--surface-raised:#292a2c;--surface-muted:#32353a;--text-secondary:#bdc3ca;color:#eff1f2;background:#17191e;color-scheme:dark}html[data-theme=ios]{--card:225 42% 99%;--background:222 33% 97%;--border:222 16% 81%}main{width:calc(100% - 96px);max-width:600px;margin:32px auto}section{position:relative;min-width:0}button{cursor:pointer}button:disabled{cursor:not-allowed}`;
const browser=await chromium.launch({args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
const report={browser:browser.version(),ids:selected,modes:{}};
try{
  for(const mode of (process.env.CARD_MODES||"gpu,fallback,reduced").split(",")){
    const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:mode==="reduced"?"reduce":"no-preference"});
    await context.addInitScript(m=>{if(m==="fallback"){const prev=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind.startsWith("webgl")?null:prev.call(this,kind,...args)}}},mode);
    const page=await context.newPage();page.setDefaultTimeout(5000);const errors=[];page.on("pageerror",e=>errors.push(e.message));
    await page.setContent("<main></main>");await page.addStyleTag({content:css+modulesCss+tokens});await page.addScriptTag({content:js});
    const frame=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const show=async (s,pair=false)=>{await page.evaluate(([s,p])=>window.show(s,p),[s,pair]);await frame();};
    for(const slug of selected){
      await show(slug,true); const one=page.locator("[data-one]"),two=page.locator("[data-two]");
      const bounds=await one.boundingBox();assert.ok(bounds.width>1 && bounds.height>1,`${mode}/${slug}`);
      if(slug==="hydration"){const a=one.getByRole("button",{name:"Log a glass of water"});for(const [n,h] of [[6,.75],[7,.875],[8,1],[0,0]]){await a.focus();await page.keyboard.press("Enter");assert.equal(await a.getAttribute("data-glass-hydration"),String(n));assert.equal(Number(await a.locator("[data-liquid-level]").getAttribute("data-liquid-level")),h);}assert.equal(await two.locator("[data-glass-hydration]").getAttribute("data-glass-hydration"),"5");}
      if(slug==="stopwatch"){await one.getByRole("button",{name:"Start stopwatch"}).click();await page.waitForTimeout(110);assert.notEqual(await one.getByRole("timer").innerText(),"00:00.00");await one.getByRole("button",{name:"Pause stopwatch"}).click();const a=await one.getByRole("timer").innerText();await page.waitForTimeout(55);assert.equal(await one.getByRole("timer").innerText(),a);await one.getByRole("button",{name:"Reset stopwatch"}).click();assert.equal((await one.getByRole("timer").innerText()).replace(/\s/g,""),"00:00.00");assert.equal(await two.locator("[data-chrono-state]").getAttribute("data-chrono-state"),"ready");}
      if(slug==="compass"){const tip=one.locator("[data-compass-bearing]");assert.equal(await tip.getAttribute("transform"),"rotate(-42 88 84)");await page.evaluate(()=>{const ev=new Event("deviceorientation");Object.defineProperties(ev,{alpha:{value:270},absolute:{value:true}});dispatchEvent(ev)});await frame();assert.equal(await tip.getAttribute("transform"),"rotate(-90 88 84)");}
      if(slug==="badge"){await one.getByRole("button",{name:"Deliver"}).click();const chip=one.locator("[data-badge-tone]");assert.equal(await chip.getAttribute("data-badge-tone"),"success");assert.ok((await chip.innerText()).includes("Delivered"));assert.equal(await two.locator("[data-badge-tone]").getAttribute("data-badge-tone"),"info");}
      if(slug==="card"){const trigger=one.getByRole("button",{name:"Field notes"});await trigger.focus();await page.keyboard.press("Enter");const dialog=page.getByRole("dialog");await dialog.waitFor();assert.equal(await dialog.locator("[data-card-spine]").getAttribute("data-card-spine"),"unfolded");await page.keyboard.press("Escape");await dialog.waitFor({state:"detached"});assert.ok(await trigger.evaluate(e=>e===document.activeElement),"focus returns to originating title");assert.equal(await two.locator("[data-card-spine]").getAttribute("data-card-spine"),"bound");}
      const ids=await page.locator("main [id]").evaluateAll(nodes=>nodes.map(n=>n.id));assert.equal(ids.length,new Set(ids).size,`duplicate IDs: ${slug}: ${ids}`);
      if(mode==="gpu"&&["stopwatch","badge","card"].includes(slug))await one.locator("[data-glass-ready]").first().waitFor({state:"attached"});
      if(mode==="gpu")await one.screenshot({path:join(out,slug+".png")});
    }
    const samples= [];
    if(mode==="fallback")for(const width of [360,390,768,1280]){await page.setViewportSize({width,height:830});for(const theme of ["light","dark","ios"]){await page.evaluate(t=>document.documentElement.dataset.theme=t,theme);
      for(const s of selected){await show(s);const fits=await page.evaluate(()=>{const a=document.querySelector("[data-one]"),b=a.getBoundingClientRect(),main=document.querySelector("main").getBoundingClientRect();return b.width>0&&b.height>0&&b.right<=main.right+1&&document.documentElement.scrollWidth<=innerWidth;});assert.ok(fits,`overflow: ${s} ${width} ${theme}`);}samples.push([width,theme]);}}
    assert.deepEqual(errors,[],`${mode} page exceptions`);report.modes[mode]={count:selected.length,pairs:selected.length,layoutCount:samples.length*selected.length,errors};
    writeFileSync(join(out,"report.json"),JSON.stringify(report,null,2));console.log("PASS",mode,selected.length,"card pairs,",samples.length*selected.length,"layout cases");await context.close();
  }
}finally{await browser.close();}
