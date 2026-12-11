import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const dom = new JSDOM('<main id="app"></main>', { pretendToBeVisual: true });
const win = dom.window;
for (const n of ["window","document","HTMLElement","HTMLCanvasElement","SVGElement","Node","NodeList","Element","Event","KeyboardEvent","getComputedStyle","requestAnimationFrame","cancelAnimationFrame"]) {
  globalThis[n] = /^(get|request|cancel)/.test(n) ? win[n].bind(win) : win[n];
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
win.HTMLCanvasElement.prototype.getContext = () => null;
win.matchMedia = query => Object.assign(new win.EventTarget(), {
  matches: query.includes("reduced-motion") && process.argv.includes("--reduce"), addListener(){}, removeListener(){},
});
const server = await createServer({ root, configFile:false, appType:"custom", esbuild:{jsx:"automatic"},
  resolve:{alias:{"@":root}}, server:{middlewareMode:true,watch:null,hmr:false,ws:false} });
const { createElement:h, act } = await import("react"), {createRoot} = await import("react-dom/client");
const stage = document.querySelector("#app"), app = createRoot(stage);
const key = (node,key) => act(() => node.dispatchEvent(new win.KeyboardEvent("keydown",{key,bubbles:true,cancelable:true})));
const paste = (node,text) => act(() => {
  const e = new win.Event("paste",{bubbles:true,cancelable:true});
  Object.defineProperty(e,"clipboardData",{value:{getData:() => text}}); node.dispatchEvent(e);
});
try {
  const {GlassOTPInput:Glass} = await server.ssrLoadModule("/components/liquid-glass/glass-otp-input.tsx");
  const {OTPInput:Source} = await server.ssrLoadModule("/components/motion/otp-input.tsx");
  for (const C of [Source,Glass]) {
    const changes=[], completions=[];
    const frame=(more={})=>h("div",null,h(C,{length:4,mask:true,label:"Enter code","aria-label":"One-time code",
      onChange:value=>changes.push(value),onComplete:value=>completions.push(value),...more}),h(C,{length:4,"aria-label":"Other code"}));
    await act(()=>app.render(frame()));
    const [first,other]=stage.querySelectorAll("input");
    assert.notEqual(first.id,other.id);
    await act(()=>first.focus());
    const lens=C===Glass?stage.querySelector("[data-code-lens]"):null;
    if(C===Glass){assert.ok(lens);assert.equal(lens.getAttribute("aria-hidden"),"true");}
    await paste(first,"1_23 4"); assert.deepEqual(completions,["1234"]);
    assert.equal(changes.at(-1),"1234");assert.ok(!first.value);
    const group=first.closest("fieldset");assert.equal(group.querySelectorAll('[data-filled="true"]').length,4);
    assert.equal(other.closest("fieldset").querySelectorAll('[data-filled="true"]').length,0);
    await key(first,"Home");await key(first,"ArrowRight");await key(first,"Delete");
    const slots=[...group.querySelectorAll("[data-filled]")];assert.deepEqual(slots.map(s=>s.dataset.filled),["true","false","true","true"]);
    await key(first,"8");assert.deepEqual(completions,["1234","1834"]);
    await act(()=>app.render(frame({status:"error",errorMessage:"Try again"})));
    assert.equal(stage.querySelector("input"),first);if(C===Glass) assert.equal(stage.querySelector("[data-code-lens]"),lens);
    assert.equal(first.getAttribute("aria-invalid"),"true");assert.ok(stage.textContent.includes("Try again"));
    await act(()=>app.render(frame({disabled:true})));assert.equal(first.disabled,true);
    await act(()=>app.render(null));
  }
  console.log("PASS: original and glass OTP keyboard slot holes, paste, masking, completion, disabled/error and independent instances",process.argv.includes("--reduce")?"(reduced)":"(normal)");
} finally { await act(()=>app.unmount());await server.close();dom.window.close(); }
