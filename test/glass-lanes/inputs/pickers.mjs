import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {root,win,h,act,stage,render,server,key,edit,close} from "./setup.mjs";
const catalog=JSON.parse(readFileSync(root+"/catalog.json")).components;
const variants=JSON.parse(readFileSync(root+"/data/liquid-glass-lanes/inputs.json"));
const click=node=>act(()=>node.click()), controls=s=>[...stage.querySelectorAll(s)];
const txt=(selector,t)=>controls(selector).find(e=>e.textContent.includes(t));
const delay=ms=>new Promise(ok=>setTimeout(ok,ms));
const tests={
 "adaptive-stepper":async()=>{const out=stage.querySelector("output"),old=out.textContent;const b=controls("button").find(x=>x.getAttribute("aria-label")?.match(/increase|increment/i))||controls("button").at(-1);await click(b);assert.notEqual(out.textContent,old)},
 "select":async(g)=>{const b=stage.querySelector("[aria-haspopup=listbox]");await click(b);assert.equal(b.getAttribute("aria-expanded"),"true");if(g)assert.ok(stage.querySelector('[data-input-facet="list-pane"]'));await click(txt("[role=option]","Vite"));assert.ok(b.textContent.includes("Vite"))},
 "combobox":async(g)=>{const b=stage.querySelector('[role=combobox]');await key(b,"ArrowDown");assert.equal(b.getAttribute("aria-expanded"),"true");if(g)assert.ok(document.querySelector('[data-input-facet="list-pane"]'));await key(b,"Escape");assert.equal(b.getAttribute("aria-expanded"),"false")},
 "multi-select":async(g)=>{const b=stage.querySelector('[role=combobox]');await key(b,"ArrowDown");assert.equal(b.getAttribute("aria-expanded"),"true");if(g)assert.ok(document.querySelector('[data-input-facet="list-pane"]'));await key(b,"Escape");assert.equal(b.getAttribute("aria-expanded"),"false")},
 "wheel-picker":async(g)=>{const b=stage.querySelector('[role=listbox]');if(b){await key(b,"ArrowDown");assert.ok(b.getAttribute("aria-label"))}else{const row=stage.querySelector('li button');assert.ok(row);await click(row)}if(g)assert.ok(stage.querySelector('[data-input-facet="drum-index"]'))},
 "cascader":async()=>{const b=controls("button").find(e=>e.textContent.trim()&&!e.disabled);const old=stage.textContent;await click(b);assert.notEqual(stage.textContent,old)},
 "date-range-picker":async()=>{const b=stage.querySelector("button");await click(b);const next=stage.querySelector('button[aria-label="Next month"]');assert.ok(next);await click(next);const day=controls("button").find(x=>x.textContent.trim()==="15");assert.ok(day);await click(day);assert.ok(stage.textContent.includes("15"))},
 "phone-input":async()=>{const i=stage.querySelector('input[type=tel]');await edit(i,"12a34");assert.match(i.value,/1234/);await click(stage.querySelector("button"));assert.ok(stage.querySelectorAll("input").length>1)},
 "color-picker":async()=>{await click(stage.querySelector("button"));const preset=stage.querySelector('button[aria-label^="Select color"]');assert.ok(preset);await click(preset);assert.ok(stage.textContent.toLowerCase().includes(preset.getAttribute("aria-label").split(" ").at(-1).toLowerCase()))},
 "autocomplete":async()=>{const input=stage.querySelector("input");await act(()=>input.focus());await edit(input,"Can");const item=txt("button","Canada");assert.ok(item);await click(item);assert.equal(input.value,"Canada")},
 "date-range-picker-card":async(g)=>{const b=controls("button").filter(x=>/^\d+$/.test(x.textContent.trim()));await click(b[4]);await click(b[6]);if(g)assert.equal(stage.querySelectorAll('[data-input-facet="date-endcap"]').length,2);const old=stage.textContent;await click(stage.querySelector('[aria-label="Next month"]'));assert.notEqual(stage.textContent,old)},
 "otp-boxed-input":async()=>{const i=controls("input");await edit(i[0],"1");assert.equal(i[0].value,"1");await edit(i[1],"2");assert.equal(i[1].value,"2");await key(i[1],"Backspace");assert.equal(i[1].value,"")},
 "otp-underline-input":async()=>{const i=controls("input");await edit(i[0],"1");assert.equal(i[0].value,"1");await edit(i[1],"2");assert.equal(i[1].value,"2");await key(i[1],"Backspace");assert.equal(i[1].value,"")},
};
let checks=0;
try{
 for(const [s,test] of Object.entries(tests)){
  for(const g of [false,true]){
   await render(null);
   const path=g?"components/previews/liquid-glass/"+variants[s].slug+".preview.tsx":catalog[s].preview_files[0]||"src/previews/"+s+".preview.tsx";
   const m=await server.ssrLoadModule("/"+path);const Preview=Object.values(m).find(x=>typeof x==="function");await render(h(Preview));
   if(!g)assert.equal(stage.querySelector("[data-input-facet]"),null,s);
   try {await test(g);}catch(e){throw Error(s+" "+(g?"glass":"original")+": "+e.message,{cause:e})}checks++;
  }
 }
 console.log("PASS:",checks,"native/variant picker & OTP journeys; reduced="+process.argv.includes("--reduce")+".");
} finally {await close();}
