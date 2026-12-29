import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {root,win,h,act,stage,render,server,key,edit,close} from "./setup.mjs";
const catalog=JSON.parse(readFileSync(root+"/catalog.json")).components;
const variants=JSON.parse(readFileSync(root+"/data/liquid-glass-lanes/inputs.json"));
const click=n=>act(()=>n.click()), blur=n=>act(()=>n.blur()), focus=n=>act(()=>n.focus());
const role=s=>stage.querySelector("[role="+s+"]");const byText=(txt,sel="button")=>[...stage.querySelectorAll(sel)].find(x=>x.textContent.trim().includes(txt));
const map={
 "text-field-input": async()=>{const i=stage.querySelector("input");await focus(i);await edit(i,"Mira");assert.equal(i.value,"Mira");assert.equal(stage.querySelector("label").control,i)},
 "search-input":async()=>{const i=stage.querySelector("input");await edit(i,"Mira");const b=stage.querySelector("button");assert.ok(b);await click(b);assert.equal(i.value,"")},
 "password-field-input":async()=>{const i=stage.querySelector("input"),b=stage.querySelector("button");await edit(i,"abc");await click(b);assert.equal(i.type,"text");assert.equal(i.value,"abc");await click(b);assert.equal(i.type,"password")},
 "textarea-field-input":async()=>{const i=stage.querySelector("textarea");await focus(i);await act(()=>{Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype,"value").set.call(i,"A sentence");i.dispatchEvent(new win.Event("input",{bubbles:true}))});assert.equal(i.value,"A sentence")},
 "input-group-field":async()=>{const i=stage.querySelector("input");await edit(i,"sample.dev");assert.equal(i.value,"sample.dev")},
 "floating-label-field-input":async()=>{const i=stage.querySelector("input");await focus(i);assert.ok(stage.querySelector("[data-floated]"));await edit(i,"V");await blur(i);assert.ok(stage.querySelector("[data-floated]"))},
 "select-field-input":async(g)=>{const b=stage.querySelector("button");await click(b);assert.ok(role("listbox"));if(g)assert.ok(stage.querySelector('[data-input-facet="option-pane"]'));await key(b,"ArrowDown");await key(b,"Enter");assert.equal(b.getAttribute("aria-expanded"),"false")},
 "phone-field-input":async()=>{const i=stage.querySelector("input");await edit(i,"2025550199");assert.match(i.value,/202/);assert.equal(i.type,"tel")},
 "checkbox-field-input":async()=>{const i=stage.querySelector("input");const was=i.checked;await click(i);assert.equal(i.checked,!was)},
 "switch-field-input":async()=>{const b=role("switch");const was=b.getAttribute("aria-checked");await click(b);assert.notEqual(b.getAttribute("aria-checked"),was)},
 "combobox-field-input":async(g)=>{const i=role("combobox");await focus(i);await key(i,"ArrowDown");assert.equal(i.getAttribute("aria-expanded"),"true");if(g)assert.ok(stage.querySelector('[data-input-facet="combo-results"]'));await key(i,"Escape");assert.equal(i.getAttribute("aria-expanded"),"false")},
 "radio-group-field-input":async()=>{const a=stage.querySelectorAll('input[type=radio]');await click(a[a.length-1]);assert.ok(a[a.length-1].checked)},
 "file-upload-field-input":async()=>{const i=stage.querySelector('input[type=file]');assert.ok(i);assert.ok(stage.querySelector("label").control===i);assert.ok(stage.textContent.toLowerCase().includes("upload"))},
 "date-field-input":async(g)=>{const b=stage.querySelector("button");await click(b);assert.ok(role("dialog"));if(g)assert.ok(stage.querySelector('[data-input-facet="date-dialog"]'));await key(b,"Escape");assert.equal(b.getAttribute("aria-expanded"),"false")},
};
let checks=0;
try{
 for(const [s,journey] of Object.entries(map)){
  for(const g of [false,true]){
   await render(null);
   const path=g?"components/previews/liquid-glass/"+variants[s].slug+".preview.tsx":catalog[s].preview_files[0]||"src/previews/"+s+".preview.tsx";
   const mod=await server.ssrLoadModule("/"+path);const Preview=Object.values(mod).find(x=>typeof x==="function");await render(h(Preview));
   if(!g)assert.equal(stage.querySelector("[data-input-facet]"),null,s);await journey(g);checks++;
  }
 }
 for(const s of ["login-form","craft-signup-form","contact-form","newsletter-form","forgot-password-form"]){
  for(const g of [false,true]){
    await render(null);const m=await server.ssrLoadModule("/"+(g?"components/liquid-glass/"+variants[s].slug+".tsx":catalog[s].component_files[0]));
    const n=g?variants[s].export:({"login-form":"LoginForm","craft-signup-form":"SignupForm","contact-form":"ContactForm","newsletter-form":"NewsletterForm","forgot-password-form":"ForgotPasswordForm"})[s];
    await render(h(m[n]));const form=stage.querySelector("form"),field=form.querySelector('input:not([aria-hidden=true]):not([type=hidden])');
    const before=g&&form.querySelector("[data-input-facet]");await act(()=>{form.dispatchEvent(new win.Event("submit",{bubbles:true,cancelable:true}))});
    assert.ok(form.querySelector('[aria-invalid=true], [role=alert]'),s+" invalid state");assert.ok(form.contains(field));
    if(g){assert.equal(form.querySelector("[data-input-facet]"),before);assert.equal(before.dataset.finish,"invalid")}
    else assert.equal(form.querySelector("[data-input-facet]"),null);checks++;
  }
 }
 console.log("PASS:",checks,"original/variant field and form journeys (file label, native editing, selectors, invalid submits); reduced="+process.argv.includes("--reduce")+".");
}finally{await close()}
