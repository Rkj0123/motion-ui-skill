import assert from "node:assert/strict";
import {fileURLToPath} from "node:url";
import {JSDOM} from "jsdom";
import {createServer} from "vite";

const root=fileURLToPath(new URL("../../../",import.meta.url));
const dom=new JSDOM('<main></main>',{pretendToBeVisual:true,url:"http://localhost"});
const {window}=dom;
for(const name of ["window","document","HTMLElement","HTMLButtonElement","HTMLCanvasElement","Element","SVGElement","Node","Event","MouseEvent","KeyboardEvent","getComputedStyle","requestAnimationFrame","cancelAnimationFrame"]){
  const value=window[name]; globalThis[name]=/^get|^request|^cancel/.test(name)?value.bind(window):value;
}
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
let reduced=false;
window.matchMedia=q=>Object.assign(new window.EventTarget(),{matches:reduced&&q.includes("prefers-reduced-motion"),addListener(){},removeListener(){}});
window.HTMLCanvasElement.prototype.getContext=()=>null;
const server=await createServer({root,configFile:false,appType:"custom",esbuild:{jsx:"automatic"},resolve:{alias:{"@":root}},
  server:{middlewareMode:true,hmr:false,watch:null,ws:false}});
const {act,createElement:h,createRef}=await import("react");
const {createRoot}=await import("react-dom/client");
const el=document.querySelector("main"), app=createRoot(el);
const load=async id=>(await server.ssrLoadModule("/components/liquid-glass/glass-"+id+".tsx")).default;
const render=e=>act(()=>app.render(e));
const wait=ms=>act(()=>new Promise(r=>setTimeout(r,ms)));
const click=b=>act(async()=>b.click());
const key=(b,type,name)=>act(()=>b.dispatchEvent(new KeyboardEvent(type,{key:name,bubbles:true})));
const fresh=async(id,props,...children)=>{await render(null);const C=await load(id);await render(h(C,props,...children));return el.querySelector("button");};
const checkState=(b,name,value)=>assert.equal(b.getAttribute(name),value);
try{
 for(reduced of [false,true]){
  let calls=0;const ref=createRef();
  for(const id of ["3d-button","3d-icon-button","soft-ui-button","inset-button","soft-pill-button","depth-outline-button","sheen-pill-button","prism-depth-button","cinder-latch-button","aqua-button","brutal-button"]){
   calls=0;const p={ref,onClick:()=>calls++,...(id==="3d-icon-button"?{label:"Open actions"}:{})};
   const b=await fresh(id,p,"Apply"); assert.equal(b,ref.current); assert(el.querySelector("[data-glass-host]"),id);
   if(id==="prism-depth-button")assert(b.querySelector('[data-layer="prism-core"][data-glass-host]'));
   if(id==="sheen-pill-button")for(const layer of ["sheen-light-band","sheen-shade-veil","sheen-rim-wire"])assert(b.querySelector('[data-layer="'+layer+'"]'));
   await click(b);assert.equal(calls,1,id);
   await fresh(id,{...p,disabled:true},"Apply"); await click(ref.current);assert.equal(calls,1,id+" disabled");
  }
  calls=0;let b=await fresh("add-to-cart-button",{loadingMs:65,resetMs:85,onClick:()=>calls++});
  await click(b);checkState(b,"data-phase","loading");
  await wait(72);checkState(b,"data-phase","added");
  await wait(95);checkState(b,"data-phase","idle");assert.equal(calls,1);
  let downloaded=0;b=await fresh("download-button",{downloadMs:65,resetMs:85,onDownload:()=>downloaded++});
  await click(b);checkState(b,"data-phase","downloading");await wait(72);checkState(b,"data-phase","done");
  await wait(95);checkState(b,"data-phase","idle");assert.equal(downloaded,1);
  calls=0;b=await fresh("hold-to-delete-button",{holdMs:500,onHoldComplete:()=>calls++});
  await key(b,"keydown"," ");checkState(b,"data-holding","true");
  await key(b,"keyup"," ");checkState(b,"data-holding",null);assert.equal(calls,0);
  await key(b,"keydown","Enter");await wait(560);checkState(b,"data-done","true");assert.equal(calls,1);
  calls=0;b=await fresh("slide-to-confirm-button",{onConfirm:()=>calls++});
  await key(b,"keydown","Enter");assert(b.disabled);assert.equal(calls,1);
  calls=0;b=await fresh("movie-pass-button",{resetDelay:null,onTear:()=>calls++},"Admit one");
  assert.equal(b.querySelectorAll("[data-glass-host]").length,2);
  await click(b);checkState(b,"data-state","torn");checkState(b,"aria-pressed","true");assert.equal(calls,1);
  const changes=[];b=await fresh("reveal-button",{secret:"ROOM 204",revealMode:"toggle",onRevealChange:v=>changes.push(v)});
  for(const st of ["revealed","hidden"]){await click(b);checkState(b,"data-state",st);}
  assert.deepEqual(changes,[true,false]);
  calls=0;b=await fresh("doubt-button",{label:"Archive",confirmations:["First?","Sure?"],resetAfter:0,onConfirm:()=>calls++});
  await click(b);await click(b);assert.equal(calls,0);await click(b);assert.equal(calls,1);
  const C=await load("bookmark-save-button");await render(h("div",null,h(C,{defaultSaved:true}),h(C,{defaultSaved:false})));
  const [a,z]=el.querySelectorAll("button");await click(a);checkState(a,"aria-pressed","false");checkState(z,"aria-pressed","false");
  await render(null);
 }
 console.log("PASS: regular and reduced no-WebGL fallback: 11 native key families incl. refs/disabled, mounted prism/sheens, cart and download lifecycles, keyboard cancellation and confirmation, separable ticket, reversible reveal, multi-step confirmation, and independent bookmark toggles.");
}finally{await act(()=>app.unmount());await server.close();window.close();}
