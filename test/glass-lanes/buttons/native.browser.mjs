import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const rows = JSON.parse(readFileSync(join(root, "data/liquid-glass-lanes/buttons.json")));
const base = new URL(process.env.GLASS_SHOWCASE_URL || "http://127.0.0.1:4173");
assert(["localhost", "127.0.0.1", "[::1]"].includes(base.hostname), "This check only runs against a local, source-synced showcase.");
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(rows);
const profiles = {
  touch: { width: 390, theme: "light", touch: true },
  fallback: { width: 360, theme: "dark", fallback: true, touch: true },
  reduced: { width: 768, theme: "dark", reduced: true },
  desktop: { width: 1280, theme: "light" },
};
const out = mkdtempSync(join(tmpdir(), "glass-button-showcase-"));
const report = { base: base.href, entries: [] };
const save = () => writeFileSync(join(out, "results.json"), JSON.stringify(report, null, 2));
console.log("Evidence:", out);
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const name of (process.env.GLASS_MODES || "touch,fallback,reduced,desktop").split(",")) {
    const mode = profiles[name];
    assert(mode, "Unknown viewport profile: "+name);
    const context = await browser.newContext({
      viewport: { width: mode.width, height: 850 }, hasTouch: !!mode.touch,
      isMobile: !!mode.touch, colorScheme: mode.theme, reducedMotion: mode.reduced ? "reduce" : "no-preference",
      permissions: ["clipboard-read", "clipboard-write"],
    });
    await context.route("**/*", route => {
      const u = new URL(route.request().url());
      if (u.origin === base.origin || ["data:", "blob:"].includes(u.protocol)) return route.continue();
      if (u.hostname === "api.github.com") return route.fulfill({ json: {stargazers_count: 0} });
      return route.abort();
    });
    await context.addInitScript(mode => {
      try { localStorage.setItem("motion-ui-showcase-theme", mode.theme); } catch {}
      if (!mode.fallback) return;
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type, ...args) {
        return /webgl/i.test(type) ? null : get.call(this, type, ...args);
      };
    }, mode);
    const page = await context.newPage();
    page.setDefaultTimeout(3500);
    for (const id of ids) {
      const { slug } = rows[id];
      const item = {id, slug, profile: name, errors: []};
      const onError = e => item.errors.push(e.message);
      page.on("pageerror", onError);
      try {
        await page.goto(new URL("/c/liquid-glass/"+slug, base).href, {waitUntil:"domcontentloaded",timeout:22000});
        const preview=page.locator('[data-preview-slug="'+slug+'"]').first();
        await preview.scrollIntoViewIfNeeded({timeout:9000});
        await page.waitForSelector('[data-preview-slug="'+slug+'"][aria-busy="false"]',{timeout:10000});
        if(!mode.reduced && !mode.fallback) await preview.locator("[data-glass-ready]").first().waitFor({state:"attached",timeout:5000});
        await preview.locator("[data-glass-host]").first().waitFor({state:"attached",timeout:2500});
        const inspect = () => preview.evaluate(el => {
          const box = el.getBoundingClientRect(), root = document.documentElement;
          const controls = Array.from(el.querySelectorAll("button,a[href],input,[role=slider],[role=menuitem],[role=button]"));
          const outside = controls.filter(node=>{
            if(node.closest('[aria-hidden="true"],[inert]'))return false;
            const r=node.getBoundingClientRect(),s=getComputedStyle(node);
            if(r.width<2||r.height<2||s.visibility==="hidden"||s.display==="none")return false;
            let overflow=node.parentElement;
            while(overflow&&overflow!==el){
              if(/^(auto|scroll)$/.test(getComputedStyle(overflow).overflowX)&&overflow.scrollWidth>overflow.clientWidth+1)return false;
              overflow=overflow.parentElement;
            }
            return r.left<box.left-2||r.right>box.right+2;
          }).map(node=>[node.tagName,(node.textContent||node.getAttribute("aria-label")||"").trim().slice(0,35)]);
          const ready = [...el.querySelectorAll("[data-glass-host][data-glass-ready]")];
          const hasPaint = ready.some(e=>{
            const c=e.querySelector("canvas");
            const ctx=c?.getContext("2d",{willReadFrequently:true});
            if (!ctx || !c.width || !c.height) return false;
            const p=ctx.getImageData(0,0,c.width,c.height).data;
            for(let i=3;i<p.length;i+=4)if(p[i]>8)return true;
            return false;
          });
          return {theme:root.dataset.theme, reduced:matchMedia("(prefers-reduced-motion:reduce)").matches, width:Math.round(box.width),
            pageOverflow:Math.max(root.scrollWidth,document.body.scrollWidth)>innerWidth+1, controls:controls.length,
            hosts:el.querySelectorAll("[data-glass-host]").length,ready:ready.length,hasPaint,outside};
        });
        item.rest=await inspect();
        assert.equal(item.rest.theme, mode.theme);
        assert.equal(item.rest.reduced, !!mode.reduced);
        assert(!item.rest.pageOverflow, "Page overflows viewport");
        if(mode.fallback)assert.equal(item.rest.ready,0,"Renderer did not actually enter fallback");
        if(!mode.fallback && !mode.reduced && !item.rest.hasPaint){
          await page.waitForTimeout(200);item.rest=await inspect();
          assert(item.rest.hasPaint,"No optical canvas has painted a non-transparent pixel");
        }
        if(process.env.GLASS_SCREENSHOTS==="1" && (name==="desktop" || name==="touch"))
          await preview.screenshot({path:join(out,name+"-"+slug+".png"),timeout:5000});
        const target=preview.locator('button:not(:disabled),[role=button]:not([aria-disabled=true]),[role=slider],a[href^="#"]').filter({visible:true}).first();
        if(await target.count()){
          await target.scrollIntoViewIfNeeded();
          item.action=await target.evaluate(node=>({tag:node.tagName,role:node.getAttribute("role"),name:(node.getAttribute("aria-label")||node.textContent||"").trim().slice(0,80)}));
          if(mode.touch)await target.tap({timeout:2500});
          else {await target.focus();await page.keyboard.press("Enter");}
        }
        await page.waitForTimeout(350);
        item.after=await inspect();
        assert(!item.after.pageOverflow,"Page overflows viewport after activation");
        assert(!item.errors.length,item.errors.join("; "));
        item.passed=true;
      } catch (e) {item.failure=String(e.message).split("\n").slice(0,3).join(" ");}
      finally {page.removeListener("pageerror",onError);report.entries.push(item);save();}
      if(!item.passed||item.rest?.outside.length||item.after?.outside.length) console.log(name,id,item.failure||"check bounds",item.rest?.outside,item.after?.outside);
      if(report.entries.length%20===0)console.log("Checked",report.entries.length);
    }
    await context.close();
  }
} finally {await browser.close();}
const failed=report.entries.filter(x=>!x.passed);
console.log("Passed",report.entries.length-failed.length,"of",report.entries.length,"route/interaction checks. Geometry flags are retained for human review.");
if(failed.length)process.exitCode=1;
