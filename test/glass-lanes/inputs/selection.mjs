import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { useState } from "react";
import { root,win,h,act,stage,render,server,key,edit,close } from "./setup.mjs";

const entries=JSON.parse(readFileSync(root+"/catalog.json")).components;
const variants=JSON.parse(readFileSync(root+"/data/liquid-glass-lanes/inputs.json"));
const click=node=>act(()=>node.click());
async function test(slug,name,initial,view,journey,after){
  for(const glass of [false,true]){
    await render(null);
    const component=await server.ssrLoadModule(glass?"/components/liquid-glass/"+variants[slug].slug+".tsx":"/"+entries[slug].component_files[0]);
    const source=glass?component[variants[slug].export]:component[name];
    function Fixture(){const [v,set]=useState(initial); return view(source,v,set,component,glass);}
    await render(h(Fixture));if(!glass)assert.equal(stage.querySelector("[data-input-facet]"),null,slug+" no-slot original");
    await journey();if(glass)after();
  }
}
const any=()=>assert.ok(stage.querySelector("[data-input-facet]"));
try{
 await test("checkbox","Checkbox",false,(C,v,set)=>h(C,{label:"Archive",checked:v,onCheckedChange:set}),
  async()=>{const b=stage.querySelector('[role=checkbox]');await click(b);assert.equal(b.getAttribute("aria-checked"),"true")},any);
 await test("switch","Switch",false,(C,v,set)=>h(C,{label:"Quiet",checked:v,onCheckedChange:set}),
  async()=>{const b=stage.querySelector('[role=switch]');await click(b);assert.equal(b.getAttribute("aria-checked"),"true")},any);
 await test("radio","RadioGroup","a",(C,v,set,m,g)=>h(C,{value:v,onValueChange:set},...["a","b"].map(x=>h(g?m.GlassRadioItem:m.RadioGroupItem,{key:x,value:x,label:x}))),
  async()=>{await click(stage.querySelectorAll("button")[1]);assert.equal(stage.querySelectorAll("button")[1].getAttribute("aria-checked"),"true")},()=>assert.equal(stage.querySelectorAll("[data-input-facet]").length,1));
 await test("range-slider","RangeSlider",10,(C,v,set)=>h(C,{value:v,onValueChange:set,min:0,max:20,step:2,"aria-label":"Exposure"}),
  async()=>{const s=stage.querySelector('[role=slider]');await key(s,"ArrowRight");assert.equal(s.getAttribute("aria-valuenow"),"12")},any);
 await test("rating","Rating",2,(C,v,set)=>h(C,{value:v,onChange:set,allowHalf:true}),
  async()=>{await key(stage.querySelector('[role=radio]'),"ArrowRight");assert.ok(stage.textContent.includes("2.5"))},()=>assert.equal(stage.querySelectorAll("[data-input-facet]").length,1));
 await test("toggle-group","ToggleGroup","x",(C,v,set)=>h(C,{value:v,onChange:set,items:[{value:"x",label:"First"},{value:"y",label:"Last"}]}),
  async()=>{const b=stage.querySelectorAll("button")[1];await click(b);assert.equal(b.getAttribute("aria-pressed"),"true")},any);
 await test("search-field","SearchField","",(C,v,set)=>h(C,{label:"Find a card",value:v,onValueChange:set}),
  async()=>{const input=stage.querySelector("input");await edit(input,"North");assert.equal(input.value,"North");await click(stage.querySelector("button"));assert.equal(input.value,"");assert.equal(win.document.activeElement,input)},any);
 await test("textarea","Textarea","",(C,v,set)=>h(C,{label:"Notes",value:v,onChange:e=>set(e.target.value),error:v.length>3?"Too long":undefined}),
  async()=>{const input=stage.querySelector("textarea");await act(()=>{Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype,"value").set.call(input,"longer");input.dispatchEvent(new win.Event("input",{bubbles:true}))});assert.equal(input.getAttribute("aria-invalid"),"true")},any);
 await test("input-clear-with-dissolve","InputClearWithDissolve","hello",(C,v,set)=>h(C,{value:v,onValueChange:set}),
  async()=>{await click(stage.querySelector("button"));assert.equal(stage.querySelector("input").value,"")},()=>{});
 for(const [s,n] of [["dimple-switch","DimpleSwitch"],["slate-chip-switch","SlateChipSwitch"]]){
  await test(s,n,false,(C,v,set)=>h(C,{checked:v,onCheckedChange:set}),async()=>{const b=stage.querySelector("input");await click(b);assert.ok(b.checked)},any);
 }
 await test("quantity-stepper-button","QuantityStepperButton",0,C=>h(C,{value:1,min:0,max:2}),async()=>{await click(stage.querySelectorAll("button")[1]);assert.ok(stage.querySelectorAll("button")[1].disabled);assert.equal(stage.querySelector("[aria-live]").textContent.trim(),"2")},any);
 await test("chip","Chip",false,(C,v,set)=>h(C,{selected:v,onSelect:()=>set(!v),label:"Proof"}),async()=>{const b=stage.querySelector("[role=button]");await key(b," ");assert.equal(b.getAttribute("aria-pressed"),"true")},any);
 console.log("PASS: 13 original and glass control journeys, keyboard/controlled/native state; group optics follow selection; reduced="+process.argv.includes("--reduce")+".");
}finally { await close() }
