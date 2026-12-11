import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root=fileURLToPath(new URL("../../../",import.meta.url));
const manifest=JSON.parse(readFileSync(root+"/data/liquid-glass-lanes/inputs.json"));
const base=process.env.SHOWCASE_URL;
if(!base || !["localhost","127.0.0.1","::1"].includes(new URL(base).hostname))throw Error("Set SHOWCASE_URL to a locally synced showcase.");
const out=process.env.INPUT_REPORT, scope=process.argv.slice(2), jobs=Object.entries(manifest).filter(([s])=>!scope.length||scope.includes(s));
const result={};
const b=await chromium.launch({channel:"chrome",headless:true});
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce",colorScheme:"dark"});
await ctx.route("**/*",r=>{const u=new URL(r.request().url());return u.origin===new URL(base).origin||["blob:","data:"].includes(u.protocol)?r.continue():r.abort();});
await ctx.addInitScript(()=>{localStorage.setItem("motion-ui-showcase-theme","dark"); const get=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(kind,...args){return kind==="webgl2"?null:get.call(this,kind,...args);};});
const save=()=>{if(out)writeFileSync(out,JSON.stringify(result,null,2));};
let cursor=0;
async function worker(){const p=await ctx.newPage();p.setDefaultTimeout(3500);
 for(;;){const index=cursor++;if(index>=jobs.length)break;const [s,e]=jobs[index],errors=[];const log=err=>errors.push(err.message);p.on("pageerror",log);
 try{await p.goto(base+"/c/liquid-glass/"+e.slug,{waitUntil:"domcontentloaded"});const host=p.locator('[data-preview-slug="'+e.slug+'"]').first();
 await host.scrollIntoViewIfNeeded({timeout:12000});await host.locator("button,input,textarea,fieldset,[role=slider],label,form,[data-input-facet],[contenteditable=true]").first().waitFor({state:"attached",timeout:9000});
 const snap=await host.evaluate(el=>{
  const describe=e=>[e.localName,e.getAttribute("type"),e.getAttribute("role"),e.getAttribute("aria-label"),e.getAttribute("placeholder"),e.getAttribute("data-slot"),(e.innerText||"").trim().slice(0,35),e.disabled?"disabled":""].filter(Boolean).join("|");
  const lines=[...el.querySelectorAll("button,input,textarea,[role=slider],[role=option],[contenteditable=true],label,[role=radio]")].slice(0,16).map(describe);
  const optical=[...el.querySelectorAll("[data-input-facet]")].map(e=>e.dataset.inputFacet);
  const bounds=el.getBoundingClientRect();const spills=[...el.querySelectorAll("input:not([type=hidden]),button,textarea,[role=slider]")].filter(e=>{const r=e.getBoundingClientRect(); const st=getComputedStyle(e);return r.width>2&&r.height>2&&st.position!=="fixed"&&st.visibility!=="hidden"&&!e.closest("[inert],[aria-hidden=true]")&&(r.right>innerWidth+1||r.left< -1);}).map(describe);
  return {width:Math.round(bounds.width),documentOverflow:document.documentElement.scrollWidth-innerWidth,spills,controls:lines,parts:[...new Set(optical)],canvases:el.querySelectorAll("canvas").length,text:(el.innerText||"").trim().slice(0,120)};
 });
 result[s]={...snap,errors};
 }catch(err){result[s]={error:err.message.split("\n").slice(0,4).join(" "),errors};}
 finally{p.off("pageerror",log);save();}
 if(index%12===11)console.log(index+1+"/"+jobs.length);
 }await p.close();}
try {await Promise.all([worker(),worker(),worker()]);console.log("checked",Object.keys(result).length,"errors",Object.entries(result).filter(([,x])=>x.error||x.errors.length).map(([s])=>s));}
finally {await ctx.close();await b.close();save();}
