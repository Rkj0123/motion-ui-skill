import assert from "node:assert/strict";
import {mkdtempSync,readFileSync,writeFileSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join,resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium} from "@playwright/test";
import {build} from "esbuild";
import postcss from "postcss";
import tailwind from "tailwindcss";

const root=fileURLToPath(new URL("../../../",import.meta.url));
const rows=JSON.parse(readFileSync(join(root,"data/liquid-glass-lanes/buttons.json")));
const ids=process.argv.slice(2).filter(x=>!x.startsWith("--"));
const list=(ids.length?ids:Object.keys(rows)).map(id=>({id,...rows[id]}));
const out=mkdtempSync(join(tmpdir(),"motion-button-evidence-"));
const nodePaths=[join(root,"node_modules")];
if(process.env.SHOWCASE_MODULES)nodePaths.push(resolve(process.env.SHOWCASE_MODULES));
const imports=list.map(({slug},i)=>`import P${i} from "./components/previews/liquid-glass/${slug}.preview";`).join("\n");
const bytes=await build({stdin:{contents:imports+`
import {createRoot} from "react-dom/client";
import {createElement as h} from "react";
const views={${list.map(({id},i)=>JSON.stringify(id)+":P"+i).join(",")}};
let app;
window.mount=id=>{ app?.unmount(); app=createRoot(document.getElementById("app")); app.render(h(views[id])); };
`,resolveDir:root,loader:"tsx"},nodePaths,alias:{"@":root,react:join(root,"node_modules/react"),"react-dom":join(root,"node_modules/react-dom")},
  bundle:true,format:"iife",outfile:join(out,"app.js"),write:false,jsx:"automatic",
  define:{"process.env.NODE_ENV":'"production"'},logLevel:"warning",
  loader:{".svg":"dataurl",".png":"dataurl",".webp":"dataurl",".jpg":"dataurl"}});
const cfg=(await import("../../../tailwind.config.js")).default;
const raw=await postcss([tailwind({...cfg,content:[...list.map(({slug})=>join(root,"components/previews/liquid-glass",slug+".preview.tsx")),join(root,"components/liquid-glass/**/*.tsx"),join(root,"components/buttons/**/*.tsx"),join(root,"components/motion/**/*.tsx"),join(root,"components/craft/**/*.tsx")]})]).process("@tailwind base;@tailwind components;@tailwind utilities;",{from:undefined});
const css=readFileSync(join(root,"lib/foundation.css"),"utf8")+"\n"+raw.css+"\n"+(bytes.outputFiles.find(f=>f.path.endsWith(".css"))?.text||"");
const js=bytes.outputFiles.find(f=>f.path.endsWith(".js")).contents;
const html='<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css"><style>:root{--radius:.65rem;--background:0 0% 100%;--foreground:222 20% 12%;--border:215 15% 75%;--card:0 0% 98%;--muted:210 15% 93%;--muted-foreground:220 12% 35%;--primary:222 45% 22%;--primary-foreground:0 0% 100%;--ring:210 80% 50%}#app{width:min(264px,100%);margin:36px auto}body{min-height:100vh}html[data-theme=dark]{background:#181a21;color:#fff;--background:220 12% 12%;--foreground:0 0% 98%;--card:220 12% 18%}</style><main id="app"></main><script src="/app.js"></script>';
let browser;
try{
 browser=await chromium.launch({channel:"chrome",headless:true,args:["--enable-unsafe-swiftshader"]});
 const data=[];
 for(const mode of (process.env.GLASS_MODE?[process.env.GLASS_MODE]:["webgl","fallback","reduced"])){
  const context=await browser.newContext({viewport:{width:390,height:690},hasTouch:true,colorScheme:mode==="fallback"?"dark":"light",reducedMotion:mode==="reduced"?"reduce":"no-preference"});
  await context.route("**/*",route=>{const u=new URL(route.request().url());if(u.hostname!=="motion.test")return route.abort(); const ext=u.pathname; return route.fulfill({body:ext==="/app.js"?js:ext==="/style.css"?css:html,contentType:ext.endsWith(".js")?"application/javascript":ext.endsWith(".css")?"text/css":"text/html"});});
  if(mode==="fallback")await context.addInitScript(()=>{const f=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind.startsWith("webgl")?null:f.call(this,kind,...args);};});
  // The test records true browser gesture handling, not synthetic DOM key events.
  const page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.setContent(html.replace('<link rel="stylesheet" href="/style.css">',"").replace('<script src="/app.js"></script>',"")); await page.addStyleTag({content:css}); await page.addScriptTag({content:Buffer.from(js).toString()}); await page.evaluate(m=>document.documentElement.dataset.theme=m,mode==="fallback"?"dark":"light");
  for(const {id} of list){
   const record={id,mode};errors.length=0;
   try{
    await page.evaluate(id=>{window.mount(id);},id);
    await page.waitForSelector("#app [data-glass-host]",{state:"attached",timeout:2200});
    if(mode==="webgl")await page.waitForSelector("#app [data-glass-ready]",{state:"attached",timeout:3500});
    if(mode==="fallback")assert.equal(await page.locator("#app [data-glass-ready]").count(),0);
    await page.waitForTimeout(320);
    if(mode==="webgl" && process.env.GLASS_SCREENSHOTS==="1")await page.locator("#app").screenshot({path:join(out,id+"-rest.png"),timeout:3500});
    const target=page.locator("#app").getByRole("button").or(page.locator("#app [role=slider],#app a[href]")).first();
    if(await target.count()&&await target.isVisible()&&await target.isEnabled()){
      await target.focus();
      // Hold, gesture and destructive workflows have separate assertions; do not bypass them with force:true.
      if(!["theme-toggle","learn-more-hover"].includes(id)){await target.press("Enter",{timeout:1300});}
    }
    await page.waitForTimeout(550);
    const geometry=await page.evaluate(()=>{
      const root=document.querySelector("#app"), b=root.getBoundingClientRect();
      const pageOverflow=document.documentElement.scrollWidth>innerWidth;
      // A renderer's transparent capture margin is not itself a clipped control.
      const scrollAncestors=[]; const outside=[...root.querySelectorAll("button,a,[role=slider],input,[role=menuitem]")].filter(x=>{
        const r=x.getBoundingClientRect(),s=getComputedStyle(x);
        let ancestor=x.parentElement;
        while(ancestor&&ancestor!==root){
          const style=getComputedStyle(ancestor);
          if(style.overflowX==="auto"||style.overflowX==="scroll"){
            if(ancestor.scrollWidth>ancestor.clientWidth+1){scrollAncestors.push(ancestor.className);return false;}
          }
          ancestor=ancestor.parentElement;
        }
        return (r.width>1&&r.height>1&&s.visibility!=="hidden"&&s.display!=="none"&&!x.closest('[aria-hidden="true"],[inert]')&&(r.left<b.left-1||r.right>b.right+1));
      }).map(x=>[x.tagName,x.textContent.trim().slice(0,32),Math.round(x.getBoundingClientRect().left-b.left),Math.round(x.getBoundingClientRect().right-b.left),Math.round(x.getBoundingClientRect().width)]);
      return {pageOverflow,outside,scrollableTracks:scrollAncestors.length,rootWidth:root.scrollWidth};
    });
    record.geometry=geometry;record.overflow=geometry.pageOverflow||geometry.outside.length>0;
    record.action=await target.count()?"focus/activate attempted":"passive";
    if(mode==="webgl" && process.env.GLASS_SCREENSHOTS==="1")await page.locator("#app").screenshot({path:join(out,id+".png"),timeout:3000});
    if(errors.length)throw Error(errors.join(" | "));
    record.ok=true;
   }catch(e){record.error=e.message.split("\n").slice(0,2).join(" ")+(errors.length?" "+errors.join(" | "):"");}
   data.push(record);console.log(mode,id,record.ok?"rendered":"FAIL",record.overflow?"overflow":"",record.error||"");
  }
  await context.close();
 }
 writeFileSync(join(out,"matrix.json"),JSON.stringify(data,null,2));console.log("Evidence: "+out);
 if(data.some(x=>!x.ok||x.overflow))process.exitCode=1;
}finally{await browser?.close();}
