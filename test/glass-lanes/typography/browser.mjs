/** Real rendered demos, two independent instances, no signed-in browser/profile or network calls. */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";
import {build} from "esbuild";
import {chromium} from "@playwright/test";
const root=fileURLToPath(new URL("../../../",import.meta.url)), source=JSON.parse(fs.readFileSync(path.join(root,"data/liquid-glass-lanes/typography.json")));
const showcase=process.env.MOTION_SHOWCASE_ROOT||path.resolve(root,"../motion-ui-showcase"), require=createRequire(import.meta.url);
const cli=process.argv.slice(2), reduced=cli.includes("--reduce"), noGL=cli.includes("--no-gl"), hardware=cli.includes("--native"), dark=cli.includes("--dark");
const width=Number(cli.find(x=>x.startsWith("--width="))?.split("=")[1] || 390);
const choose=cli.filter(s=>!s.startsWith("--")); const ids=choose.length?choose:Object.keys(source);
const dir=process.env.MOTION_TYPE_ARTIFACTS||fs.mkdtempSync(path.join(os.tmpdir(),"motion-ink-"));
const demoSrc=ids.map((s,i)=>{const {slug,export:e}=source[s];return `import { ${e}Preview as P${i} } from "./components/previews/liquid-glass/${slug}.preview";`}).join("\n")+
`import React from "react";import {createRoot} from "react-dom/client";const Demo=[${ids.map((_,i)=>"P"+i).join(",")}][Number(new URLSearchParams(location.search).get("i"))];createRoot(document.querySelector("main")).render(<><article id="one"><Demo/></article><article id="two"><Demo/></article></>);`;
const cssDir=path.join(showcase,"dist/assets");
const cssPath=fs.readdirSync(cssDir).find(s=>/^index-.*\.css$/.test(s)); assert(cssPath,"Build the local showcase's host CSS before this test.");
const aliases={"@/src/site":path.join(showcase,"src/site"),"@":root,react:path.dirname(require.resolve("react/package.json")),"react-dom":path.dirname(require.resolve("react-dom/package.json")),"next/image":path.join(showcase,"src/site/shims/next-image.tsx"),"next/link":path.join(showcase,"src/site/shims/next-link.tsx")};
const out=await build({stdin:{contents:demoSrc,loader:"tsx",resolveDir:root},absWorkingDir:root,bundle:true,write:false,outfile:"app.js",jsx:"automatic",minify:true,target:"es2022",alias:aliases,nodePaths:[path.join(showcase,"node_modules")],define:{"process.env.NODE_ENV":'"production"',"import.meta.env.BASE_URL":'"/"', "import.meta.env.DEV":"false"},loader:{".png":"dataurl",".svg":"dataurl",".jpg":"dataurl",".woff2":"dataurl"}});
const js=out.outputFiles.find(f=>f.path.endsWith(".js")).text, css=fs.readFileSync(path.join(cssDir,cssPath),"utf8")+"\n"+out.outputFiles.filter(f=>f.path.endsWith(".css")).map(f=>f.text).join("\n");
const browser=await chromium.launch({headless:true,...(hardware?{channel:"chrome"}:{}),args:hardware?["--use-angle=metal"]:["--enable-unsafe-swiftshader"]});
const page=await browser.newPage({viewport:{width,height:850},colorScheme:dark?"dark":"light",reducedMotion:reduced?"reduce":"no-preference",hasTouch:width<450});
if(noGL)await page.addInitScript(()=>{const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...a){return type==="webgl2"?null:orig.call(this,type,...a)}});
let errors=[];page.on("pageerror",e=>errors.push(e.message));
await page.route("**/*",async r=>{
 const u=new URL(r.request().url());if(u.host!=="type.test")return r.abort();if(u.pathname==="/app.js")return r.fulfill({contentType:"application/javascript",body:js});if(u.pathname==="/app.css")return r.fulfill({contentType:"text/css",body:css});
 if(u.pathname.startsWith("/preview/")){const local=path.join(showcase,"public/preview",path.basename(u.pathname));if(fs.existsSync(local))return r.fulfill({path:local});}
 if(u.pathname!=="/")return r.fulfill({status:404,body:""});
 return r.fulfill({contentType:"text/html",body:`<!doctype html><html lang="en" class="${dark?"dark":""}" data-theme="${dark?"dark":"light"}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8"><link rel="stylesheet" href="/app.css"><style>body{margin:0}main{box-sizing:border-box;width:100%;padding:12px}article{box-sizing:border-box;width:${width<450?264:Math.min(width-48,520)}px;max-width:100%;margin:6px auto 30px;min-height:200px} article>section{overflow-wrap:anywhere}</style><main></main><script src="/app.js"></script></html>`});
});
const results={reduced,noGL,width,dark,hardware,cases:[]}; const root1=page.locator("#one"),root2=page.locator("#two");
const button=(text)=>root1.getByRole("button",{name:text,exact:true});const click=async text=>{await button(text).click();};
const chooseMode=async text=>{await click(text);assert.equal(await button(text).getAttribute("aria-pressed"),"true");assert.notEqual(await root2.getByRole("button",{name:text,exact:true}).getAttribute("aria-pressed"),"true");};
async function displayed(part, text) { await page.waitForFunction(([key,wanted])=>document.querySelector('#one [data-ink-facet="'+key+'"]')?.parentElement?.textContent?.includes(wanted),[part,text]); }
const pause=ms=>page.waitForTimeout(ms);
for(const [i,id] of ids.entries()){
 try{
  errors=[];await page.goto("http://type.test/?i="+i);await root1.locator("[data-ink-facet]").first().waitFor({state:"attached",timeout:4500});
  switch(id){
   case "kbd":await chooseMode("Escape");assert.match(await root1.locator("kbd").textContent(),/⎋|Esc/i);break;
   case "text-swap":await chooseMode("South");await chooseMode("East");await displayed("typecase","East");break;
   case "text-morph":await chooseMode("Marker");await chooseMode("Marked");await pause(reduced?40:500);assert.equal(await root1.locator('[data-ink-facet="changing-letters"]').evaluate(el=>el.parentElement.parentElement.textContent),"Marked");break;
   case "split-text":await chooseMode("Letter");await displayed("entry-guide","Ink");break;
   case "spinning-counter":await chooseMode("1,294");assert.equal(await root1.locator(".sr-only").first().textContent(),"1,294");break;
   case "text-reveal":await chooseMode("Letters");await displayed("line-guide","Make room");break;
   case "texts-reveal":await chooseMode("Fast");await displayed("first-word-stop","Each");break;
   case "pro-gradient-text":{const n=root1.locator("h2");const before=await n.evaluate(e=>e.style.backgroundImage);await chooseMode("Jade");assert.notEqual(await n.evaluate(e=>e.style.backgroundImage),before);break;}
   case "text-shimmer":await chooseMode("Fast");assert.match(await root1.locator(".motion-text-shimmer").evaluate(e=>e.style.animation),/1.1s/);if(reduced)assert.equal(await root1.locator(".motion-text-shimmer").evaluate(e=>getComputedStyle(e).animationName),"none");break;
   case "in-view-title":await chooseMode("Wipe");assert.match(await root1.locator("h2").textContent(),/In plain sight/);break;
   case "countdown":await click("Finish");await root1.locator('[role="timer"][data-complete]').waitFor({state:"attached"});assert.match(await root1.getByRole("timer").textContent(),/Proof ready/);await click("Reset");assert.equal(await root1.locator('[role="timer"][data-complete]').count(),0);break;
   case "slot-text":await chooseMode("Boarding");assert.equal(await root1.locator('[aria-live="polite"]').textContent(),"Boarding");break;
   case "animated-counter":await chooseMode("9,806");assert.match(await root1.locator(".sr-only").textContent(),/9,806/);break;
   case "expandable-text":await click("Open the column");assert.equal(await button("Fold the column").getAttribute("aria-expanded"),"true");await button("Fold the column").press("Enter");assert.equal(await button("Open the column").getAttribute("aria-expanded"),"false");break;
   case "glitch-text":await chooseMode("Scramble");assert(await root1.locator('[data-ink-facet="signal-slit"]').count());break;
   case "scrollvelocitytext":{const sc=root1.getByLabel("Scrollable galley");await click("Advance");assert(await sc.evaluate(e=>e.scrollTop)>0);await click("Rewind");assert.equal(await sc.evaluate(e=>e.scrollTop),0);break;}
   case "text-scramble-decoder":await button("Decode message").press("Enter");await pause(reduced?50:850);assert.match(await root1.locator('[aria-label="PLATE 037"]').textContent(),/PLATE 037/);break;
   case "flip-text":await chooseMode("Loop");assert.equal(await root1.locator(".flip-char").first().evaluate(e=>getComputedStyle(e).animationIterationCount),reduced?"1":"infinite");break;
   case "gravity-letters":{const n=button("Drop a glyph"),glyphs=n.locator("[aria-hidden]:not([data-ink-facet]) > span.absolute");await n.press("Space");await n.click({position:{x:30,y:20}});assert.equal(await glyphs.count(),2);assert.equal(await root2.locator('[data-slot=gravity-letters] [aria-hidden]:not([data-ink-facet]) > span.absolute').count(),0);break;}
   case "drop-cap-editorial":assert(/\S/.test(await root1.locator('[data-ink-facet="initial-seal"]').evaluate(e=>e.parentElement.textContent)));break;
   case "editorial-quote":assert(/\S/.test(await root1.locator('[data-ink-facet="marked-word"]').evaluate(e=>e.parentElement.textContent)));break;
   case "magazine-cover":{const b=root1.locator("button");await b.focus();await b.press("Space");assert.equal(await b.evaluate(e=>e===document.activeElement),true);break;}
   case "journal-writing":{const txt=root1.getByRole("textbox",{name:"Journal entry"});await txt.fill("one two three four");assert.equal(await root1.getByRole("status").getAttribute("aria-label"),"Saving");await root1.getByRole("status",{name:"Saved"}).waitFor();await displayed("word-count","4 words");assert.notEqual(await root2.getByRole("textbox",{name:"Journal entry"}).inputValue(),"one two three four");break;}
   case "keyboard-shortcuts":assert(await root1.locator('[data-ink-facet="chord"]').count()>=2);break;
   case "denim-product-editorial":assert.equal(await root1.getByRole("img").count(),2);assert.equal(await root1.locator('[data-ink-facet="fabric-loupe"]').evaluate(e=>getComputedStyle(e).zIndex),"1");break;
   case "daily-motivation":assert.equal(await root1.locator('[data-ink-facet="sticker"]').evaluate(e=>e.parentElement.textContent?.trim()),"GOOD DAY!");break;
   case "cafe-menu-board":assert.equal(await root1.locator('[data-ink-facet="menu-price"]').count(),1);await displayed("menu-price","₹180");assert.match(await root1.textContent(),/Matcha Latte/);break;
   case "annotated-text":{const id=await page.locator("filter[id]").evaluateAll(es=>es.map(e=>e.id));assert(id.length>=4);assert.equal(new Set(id).size,id.length);break;}
   case "number":{await click("Change value");assert.equal(await root1.locator(".sr-only").first().textContent(),"9032");await chooseMode("Digit swap");await chooseMode("Count");break;}
   case "text-animation":for(const m of ["Reveal","Shimmer","Cascade","Decode"]){await chooseMode(m);assert(await root1.locator('[data-ink-facet]:not([data-ink-facet="specimen-key"])').count());}await click("Replay");break;
   default:throw Error("No semantic test for "+id);
  }
  await pause(100);
  const props=await root1.evaluate(e=>{
   const f=Array.from(e.querySelectorAll('[data-ink-facet]:not([data-ink-facet="specimen-key"])')),b=e.getBoundingClientRect();
   return {facets:f.length,nonzero:f.filter(n=>n.getBoundingClientRect().width>0&&n.getBoundingClientRect().height>0).length,ready:f.filter(n=>n.hasAttribute("data-glass-ready")).length,contentWidth:e.scrollWidth,width:e.clientWidth,pageWidth:document.documentElement.scrollWidth,viewport:innerWidth,missingImages:[...e.querySelectorAll('img')].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.alt),offscreenControls:[...e.querySelectorAll("button,input,textarea,[tabindex='0']")].filter(n=>{const r=n.getBoundingClientRect();return r.width>1&&(r.right>b.right+2||r.left<b.left-2)}).map(n=>n.textContent.slice(0,15))};
  });assert(props.nonzero>0,id+" has no sized native optical target "+JSON.stringify(props));assert.deepEqual(props.offscreenControls,[]);assert.equal(props.pageWidth,props.viewport);assert.deepEqual(props.missingImages,[]);assert.deepEqual(errors,[]);
  if(process.env.MOTION_TYPE_SCREENSHOTS)await root1.screenshot({path:path.join(dir,id+"-"+width+".png")});
  results.cases.push({id,...props});
 }catch(e){results.cases.push({id,error:String(e?.message||e).slice(0,650),pageErrors:errors});}
}
await browser.close();fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,"results-"+width+"-"+(noGL?"fallback":"gpu")+".json"),JSON.stringify(results,null,2));
const bad=results.cases.filter(s=>s.error);console.log(`${ids.length-bad.length}/${ids.length} independent fixture journeys at ${width}px (${dark?"dark":"light"},${noGL?"no-WebGL":"GPU"},${reduced?"reduced":"motion"}), ${dir}`);if(bad.length){console.error(bad);process.exitCode=1;}
