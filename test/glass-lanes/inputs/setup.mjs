
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const dom = new JSDOM('<main id="root"></main>', { pretendToBeVisual: true });
const win = dom.window;
for (const name of ["window","document","MutationObserver","HTMLInputElement","HTMLTextAreaElement","HTMLButtonElement","HTMLDivElement","HTMLFormElement","HTMLLabelElement","HTMLSelectElement","DOMParser","DOMRect","CustomEvent","File","FileReader","HTMLElement","HTMLCanvasElement","Element","SVGElement","Node","NodeList","Event","MouseEvent","KeyboardEvent","getComputedStyle","requestAnimationFrame","cancelAnimationFrame"]) {
  const value = win[name];
  globalThis[name] = typeof value === "function" && /^(get|request|cancel)/.test(name) ? value.bind(win) : value;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
win.scrollTo = () => {};
win.HTMLElement.prototype.scrollIntoView = () => {};
win.HTMLElement.prototype.scrollTo = () => {};
window.IntersectionObserver = globalThis.IntersectionObserver = class { observe(){} unobserve(){} disconnect(){} };
win.HTMLCanvasElement.prototype.getContext = () => null;
win.matchMedia = q => Object.assign(new win.EventTarget(), { matches: q.includes("prefers-reduced-motion") && process.argv.includes("--reduce"), addListener(){}, removeListener(){} });
window.ResizeObserver = globalThis.ResizeObserver = class { observe(){} unobserve(){} disconnect(){} };
const server = await createServer({root,configFile:false,appType:"custom",esbuild:{jsx:"automatic"},resolve:{alias:{"@":root,"next/link":root+"/test/glass-lanes/inputs/link-fixture.tsx"}},server:{middlewareMode:true,watch:null,hmr:false,ws:false}});
const { createElement:h,act,createRef } = await import("react");
const { createRoot } = await import("react-dom/client");
const stage=document.getElementById("root"), app=createRoot(stage);
const render=e=>act(()=>app.render(e));
const get=(s,n)=>server.ssrLoadModule("/components/liquid-glass/"+s+".tsx").then(m=>m[n]);
const key=(node,k)=>act(()=>node.dispatchEvent(new win.KeyboardEvent("keydown",{bubbles:true,cancelable:true,key:k})));
const edit=(node,value)=>act(()=>{
  Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value").set.call(node,value);
  node.dispatchEvent(new win.Event("input",{bubbles:true}));
});
export { root,dom,win,server,h,act,stage,render,get,key,edit };
export const close = async () => { await act(()=>app.unmount()); await server.close();dom.window.close(); };
