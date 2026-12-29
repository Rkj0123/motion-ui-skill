import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { exercise } from "./exercise.mjs";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const sibling = process.env.MOTION_SHOWCASE_ROOT || path.resolve(root, "../motion-ui-showcase");
const require = createRequire(import.meta.url);
const source = JSON.parse(fs.readFileSync(path.join(root,"data/liquid-glass-lanes/navigation.json"),"utf8"));
const ids = process.argv.slice(2).filter(x=>!x.startsWith("--"));
const chosen = ids.length ? ids : Object.keys(source);
const artifacts = process.env.MOTION_NAV_ARTIFACTS || fs.mkdtempSync(path.join(os.tmpdir(),"nav-glass-"));
const devCssDir = path.join(sibling,"dist/assets");
const shellCss = fs.existsSync(devCssDir) ? fs.readFileSync(path.join(devCssDir,fs.readdirSync(devCssDir).find(x=>/^index-.*\.css$/.test(x))),"utf8") : fs.readFileSync(path.join(root,"lib/foundation.css"),"utf8");
const alias = { "@/src/site":path.join(sibling,"src/site"), "@":root, react:path.dirname(require.resolve("react/package.json")), "react-dom":path.dirname(require.resolve("react-dom/package.json")) };
for (const [id, name] of Object.entries({"next/link":"next-link.tsx","next/image":"next-image.tsx","next/navigation":"next-navigation.ts","next/font/google":"next-font.ts"})) {
  const file = path.join(sibling,"src/site/shims",name); if(fs.existsSync(file)) alias[id]=file;
}
fs.mkdirSync(artifacts,{recursive:true});
const reduced=process.argv.includes("--reduce"), noGL=process.argv.includes("--no-gl"), narrow=process.argv.includes("--narrow");
const browser=await chromium.launch({ headless:true, args:["--enable-unsafe-swiftshader"] });
const page=await browser.newPage({ viewport:{width:narrow?360:process.argv.includes("--phone")?390:process.argv.includes("--tablet")?768:1280,height:760}, reducedMotion:reduced?"reduce":"no-preference", hasTouch:process.argv.includes("--touch") });
page.setDefaultTimeout(2200);
if(noGL) await page.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==="webgl2"?null:get.call(this,type,...args)}});
let js="",css="";const issues=[],errors=[];
page.on("pageerror",e=>errors.push(e.message));
await page.route("**/*",route=>{
 const url=new URL(route.request().url());
 if(url.hostname!=="glass.test") return route.abort();
 if(url.pathname==="/demo.js") return route.fulfill({contentType:"application/javascript",body:js});
 if(url.pathname==="/demo.css") return route.fulfill({contentType:"text/css",body:shellCss+"\n"+css});
 if(url.pathname!=="/")return route.fulfill({status:404,body:""});
 return route.fulfill({contentType:"text/html",body:`<!doctype html><html lang="en" class="${process.argv.includes("--dark")?"dark":""}" data-theme="${process.argv.includes("--dark")?"dark":"light"}"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/demo.css"><style>body{margin:0} #scene{box-sizing:border-box;margin:24px auto;max-width:${narrow?264:710}px;min-height:240px} #outside{position:fixed;bottom:0;right:0}</style><main id="scene"></main><button type="button" id="outside">Outside test</button><script src="/demo.js"></script></html>`});
});
try {
 for(const id of chosen) {
  const row=source[id]; if(!row)throw Error("No such authored variant: "+id);
  try {
   errors.length=0;
   const router=["hook-sidebar","gooey-nav"].includes(id);
   const renderer=`${router?'import {MemoryRouter} from "react-router-dom";':""}import React from "react";import {createRoot} from "react-dom/client";import Demo from "./components/previews/liquid-glass/${row.slug}.preview";createRoot(document.getElementById("scene")).render(${router?"<MemoryRouter><Demo/></MemoryRouter>":"<Demo/>"});`;
   const result=await build({stdin:{contents:renderer,resolveDir:root,loader:"tsx"},absWorkingDir:root,jsx:"automatic",outfile:"demo.js",target:"es2022",bundle:true,minify:true,write:false,logLevel:"silent",nodePaths:[path.join(sibling,"node_modules")],alias,define:{"process.env.NODE_ENV":'"production"',"import.meta.env.BASE_URL":'"/"',"import.meta.env.DEV":"false"},loader:{".png":"dataurl",".jpg":"dataurl",".svg":"dataurl",".woff2":"dataurl"}});
   js=result.outputFiles.find(f=>f.path.endsWith(".js")).text;css=result.outputFiles.find(f=>f.path.endsWith(".css"))?.text||"";
   await page.goto("http://glass.test/?id="+id); await page.locator("#scene > *").first().waitFor({state:"attached",timeout:2500});
   const trigger=page.locator('#scene button:not([disabled]):not([aria-hidden="true"]),#scene [role="button"]:not([aria-disabled="true"])').first();
   if(id==="tabs"){const first=page.getByRole("tab",{name:"Overview",exact:true});await first.focus();await first.press("ArrowRight");assert.equal(await page.getByRole('tab',{name:"Activity",exact:true}).getAttribute("aria-selected"),"true");await page.keyboard.press("ArrowLeft");}
   if(id==="file-menu"){await trigger.focus();await trigger.press("ArrowDown");await page.getByRole("menu").waitFor();await page.keyboard.press("End");assert.equal(await page.evaluate(()=>document.activeElement.getAttribute("aria-label")),"Delete");await page.keyboard.press("Escape");assert.equal(await trigger.getAttribute("aria-expanded"),"false");}
   if(id==="pull-to-refresh"){const refresh=page.getByRole("button",{name:"Refresh",exact:true});await refresh.focus();await refresh.press("Enter");assert.equal(await page.getByRole("region",{name:"Activity feed"}).getAttribute("aria-busy"),"true");}
   if(process.argv.includes("--exercise"))await exercise(id,page,process.argv.includes("--touch"));
   if(process.argv.includes("--inspect")) {
     const info=await page.evaluate(()=>Array.from(document.querySelectorAll('#scene button,#scene a,#scene input,#scene [role="button"],#scene [role="tab"],#scene [role="separator"]')).filter(e=>e.checkVisibility()&&e.clientWidth).slice(0,8).map(e=>e.getAttribute("aria-label")||e.getAttribute("placeholder")||e.textContent.trim().slice(0,38)||e.getAttribute("role")||e.tagName));
     fs.writeFileSync(path.join(artifacts,row.slug+".json"),JSON.stringify(info));
   }
   if(!reduced&&!noGL&&await page.locator('[data-nav-optic]').count()) await page.waitForFunction(()=>document.querySelector('[data-nav-optic][data-glass-ready]'),null,{timeout:900}).catch(()=>{});
   const dimensions=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,count:document.querySelectorAll('[data-nav-optic]').length,ready:document.querySelectorAll('[data-nav-optic][data-glass-ready]').length}));
   if(errors.length)throw Error(errors.join("; "));
   if(dimensions.scroll>dimensions.width+2)throw Error("page overflow "+JSON.stringify(dimensions));
   if(["tabs","file-menu","pull-to-refresh"].includes(id))assert.ok(dimensions.count>0);
   if((reduced||noGL)&&dimensions.ready)throw Error("expected fallback, found active optics");
   if(process.argv.includes("--screens"))await page.screenshot({path:path.join(artifacts,row.slug+".png")});
   console.log("PASS",id,JSON.stringify(dimensions));
  }catch(e){issues.push([id,(errors.length?errors.join("; ")+" | ":"")+e.message.split("\n").slice(0,4).join(" ")]);console.log("FAIL",...issues.at(-1));}
 }
} finally {await browser.close();}
fs.writeFileSync(path.join(artifacts,"results.json"),JSON.stringify({chosen,issues,reduced,noGL,narrow},null,2));
assert.deepEqual(issues,[]); console.log("PASS",chosen.length,"live navigation previews; reduced="+reduced+", forced no WebGL2="+noGL+", narrow="+narrow);
