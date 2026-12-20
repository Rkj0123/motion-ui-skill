import assert from "node:assert/strict";

export async function exercise(id, page, touch = false) {
  const click = async node => touch ? node.tap({timeout:1800}) : node.click({timeout:1800});
  const first = page.locator('#scene button:not([disabled]):visible').first();
  const button = name => page.getByRole("button",{name,exact:true}).first();
  const role = (r,n) => page.getByRole(r,n ? {name:n,exact:true}:{}).first();
  const target = part => page.locator('[data-nav-optic="'+part+'"]').first();
  const present = async node => node.waitFor({state:"visible",timeout:1600});
  const hasOptic = async part => assert.ok(await page.locator('[data-nav-optic="'+part+'"]').count(),id+" has "+part);
  const supports = source => source.split(" ").includes(id);
  if(id==="tabs") {
    if(touch){const tab=page.getByRole("tab",{name:"Activity",exact:true});await click(tab);assert.equal(await tab.getAttribute("aria-selected"),"true");}
    return;
  }
  if(id==="file-menu"){
    if(touch){const trigger=button("Open context menu");await click(trigger);await click(role("menuitem","Edit"));assert.equal(await trigger.getAttribute("aria-expanded"),"false");assert.match(await role("status").textContent(),/Edit/);await click(trigger);await click(page.locator("#outside"));assert.equal(await trigger.getAttribute("aria-expanded"),"false");}
    return;
  }
  if(id==="pull-to-refresh"){
    if(touch){
      const scroller=role("region","Activity feed"), cdp=await page.context().newCDPSession(page);
      await page.waitForFunction(()=>document.querySelector('[aria-label="Activity feed"]').getAttribute("aria-busy")==="false");
      const r=await scroller.boundingBox(), x=Math.round(r.x+r.width/2), y=Math.round(r.y+26);
      for(const end of ["touchCancel","touchEnd"]){await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
        for(const d of [32,78,135,210])await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:y+d}]});
        await cdp.send("Input.dispatchTouchEvent",{type:end,touchPoints:[]});
        assert.equal(await scroller.getAttribute("aria-busy"),end==="touchEnd"?"true":"false");}
      await cdp.detach();
    }
    return;
  }
  if(supports("bottom-sheet center-morph-modal drawer morphing-modal morphing-dialog sheet dialog command-menu spotlight-search family-drawer")){
    await click(first); const panel=role("dialog");await present(panel);await hasOptic("panel");
    if(id==="command-menu"||id==="spotlight-search") {const input=panel.locator("input").first();await input.fill(id==="command-menu"?"tabs":"ridge");assert.equal(await input.inputValue(),id==="command-menu"?"tabs":"ridge");}
    await page.keyboard.press("Tab");assert.ok(await panel.evaluate(e=>e.contains(document.activeElement)),id+" keeps keyboard inside");
    await page.keyboard.press("Escape");await panel.waitFor({state:"hidden",timeout:1800});
    const enabled=await first.isEnabled(); if(enabled) {await click(first);await present(role("dialog"));await page.keyboard.press("Escape");}
    return;
  }
  if(supports("user-menu kebab-actions share-menu filter-sort workspace-switcher origin-dropdown dropdown-menu menubar context-menu")){
    if(id==="context-menu") {const anchor=page.locator('[aria-haspopup="menu"]').first();await anchor.focus();await anchor.press("Shift+F10");}
    else await click(id==="menubar"?role("menuitem","File"):first);
    const menu=role("menu");await present(menu);await hasOptic("panel");
    const bounds=await menu.boundingBox(), viewport=page.viewportSize();
    assert.ok(bounds && bounds.x>=-2 && bounds.x+bounds.width<=viewport.width+2,id+" fully visible horizontally: "+JSON.stringify([bounds,await menu.evaluate(e=>({translate:e.style.translate,computed:getComputedStyle(e).translate,viewport:visualViewport?.width,scrollX,facets:e.querySelectorAll(":scope > [data-nav-facet]").length}))]));
    assert.ok(await menu.locator('[role^="menuitem"]').count(),id+" has an accessible action");
    await page.keyboard.press("End");await page.keyboard.press("Escape");await menu.waitFor({state:"hidden",timeout:1800});
    return;
  }
  if(supports("accordion bouncy-accordion collapsible stack-unfold-panel")){
    const toggles=page.locator('#scene button[aria-expanded]:not([disabled])');
    const t=await toggles.count()>1?toggles.nth(1):toggles.first();
    const before=await t.getAttribute("aria-expanded");await click(t);assert.notEqual(await t.getAttribute("aria-expanded"),before);
    await click(t);assert.equal(await t.getAttribute("aria-expanded"),before);return;
  }
  if(supports("expandable-tabs morphing-tabs segmented-control segmented-toggle-button")){
    const t=page.getByRole("tab").nth(1);await click(t);assert.equal(await t.getAttribute("aria-selected"),"true");
    if(id==="segmented-control"){await t.press("ArrowLeft");assert.equal(await role("tab").getAttribute("aria-selected"),"true");} return;
  }
  if(supports("tooltip hover-card")) {const a=id==="tooltip"?first:page.locator('#scene [tabindex="0"]').first();await a.focus();await present(role("tooltip"));await hasOptic("panel");await page.keyboard.press("Escape");return;}
  if(supports("popover")) {await click(button("Edit profile"));const dialog=role("dialog");await present(dialog);await dialog.locator("input").first().focus();await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden",timeout:1500});return;}
  if(supports("speed-dial hamburger-menu presence-dock")) {const t=page.locator('#scene button[aria-expanded]').first();const before=await t.getAttribute("aria-expanded");await click(t);assert.notEqual(await t.getAttribute("aria-expanded"),before);await click(t);assert.equal(await t.getAttribute("aria-expanded"),before);return;}
  if(supports("pagination slide-pagination")) {const current=page.locator('#scene [aria-current="page"]');const n=Number(await current.innerText());await click(button("Next page"));assert.equal(Number(await current.innerText()),n+1);await click(button("Previous page"));assert.equal(Number(await current.innerText()),n);return;}
  if(supports("app-dock editor-tool-dock dock bounce-sidebar proximity-sidebar rail-toc")) {const name={"app-dock":"Search","editor-tool-dock":"Draw","dock":"Mail","bounce-sidebar":"Components","proximity-sidebar":"Go to Details","rail-toc":"Details"}[id];const t=button(name);await click(t);assert.ok((await t.getAttribute("aria-pressed"))==="true"||!!await t.getAttribute("aria-current"), id+" selects "+name);return;}
  if(id==="breadcrumb"){const more=button("Show collapsed breadcrumb steps");await click(more);assert.equal(await more.count(),0);return;}
  if(id==="command"){const field=role("combobox");await field.fill("night");const choice=role("option","Night observations");await present(choice);await field.press("Enter");assert.match(await role("status").textContent(),/Night observations/);return;}
  if(id==="scroll-area"){const a=role("region","Expedition log");const delta=await a.evaluate(e=>{e.scrollTop=65;return e.scrollTop;});assert.ok(delta>0);await hasOptic("edge");return;}
  if(id==="scroll-animation"){const a=page.locator('#scene .overflow-y-auto').first();assert.ok(await a.evaluate(e=>{e.scrollTop=85;return e.scrollTop;}));await click(button("Scroll to top"));await hasOptic("edge");return;}
  if(id==="scroll-progress"){await click(button("Show sections"));const forest=button("Forest");await present(forest);await click(forest);return;}
  if(id==="scroll-progress-nav"){const scroll=role("region","Trail descriptions");await scroll.evaluate(el=>el.scrollTop=130);const trigger=button("Toggle section menu");if(await trigger.isVisible()){await click(trigger);assert.ok(await page.getByRole("button",{name:/Forest/}).count());}await hasOptic("edge");return;}
  if(id==="smooth-scroll"){await hasOptic("edge");const scroll=await page.evaluate(()=>{const old=document.documentElement.scrollTop, m=document.createElement("div");m.style.height="140vh";document.body.append(m);window.scrollTo(0,200);return document.documentElement.scrollTop>old;});assert.ok(scroll);return;}
  if(id==="sticky-pages"){const a=role("region","Scroll through the three sample pages");assert.ok(await a.evaluate(e=>{e.scrollTop=110;return e.scrollTop;}));assert.equal(await page.locator('[data-nav-optic="page"]').count(),3);return;}
  if(id==="resizable-panels"||id==="resizable"){const sep=role("separator");await sep.focus();const before=await sep.getAttribute("aria-valuenow");await sep.press("ArrowRight");if(before!==null)assert.notEqual(await sep.getAttribute("aria-valuenow"),before);await hasOptic("edge");return;}
  if(id==="cookie-consent"){await click(button("Customize"));await present(role("switch"));let sw=role("switch"), old=await sw.getAttribute("aria-checked");await click(sw);assert.notEqual(await sw.getAttribute("aria-checked"),old);return;}
  if(id==="focus-mode"){await click(page.getByRole("button",{name:/^Focus on /}).first());await present(page.getByRole("button",{name:/^Exit focus/}).first());await page.keyboard.press("Escape");return;}
  if(id==="sidebar"){const t=button("Open notebook navigation");if(await t.isVisible()){await click(t);await present(role("dialog"));await page.keyboard.press("Escape");}else {await click(button("Entries"));await click(button("Field notes"));}return;}
  if(id==="animated-sidebar"){await click(first);if(page.viewportSize().width<768){await present(role("dialog"));await page.keyboard.press("Escape");}return;}
  if(id==="sidebar-stackbits"){await click(button("Open sidebar"));await click(button("Projects"));await hasOptic("panel");await click(button("Close sidebar"));return;}
  if(id==="navigation-menu"){const t=button("Atlas");await t.focus();await t.press("Enter");await t.press("ArrowDown");await present(page.getByText("River crossings",{exact:true}).first());await hasOptic("panel");await page.keyboard.press("Escape");return;}
  if(id==="dropdown-menu-morph"||id==="morphing-mega-menu"){const t=button("Products");await t.focus();await hasOptic("panel");const d=button("Developers");await d.focus();await hasOptic("panel");await page.keyboard.press("Escape");return;}
  if(id==="spotlight-bar"){const input=page.locator("#scene input").first();await input.focus();await present(role("listbox"));await input.press("ArrowDown");await input.press("Escape");return;}
  if(id==="peek-card"){const anchor=page.locator('#scene [data-nav-optic="anchor"]').first();await anchor.focus();await present(target("panel"));await page.keyboard.press("Escape");await target("panel").waitFor({state:"hidden",timeout:1500});return;}
  if(id==="preview-rail"){await role("link","Components").focus();await hasOptic("panel");return;}
  if(id==="shared-layout-bg"){await first.focus();if(!await page.locator('[data-nav-optic="selection"]').count())await first.hover();await hasOptic("selection");return;}
  if(id==="cursor-follower"){const a=page.getByText("Contour study");await a.hover();await page.mouse.move(120,75);await a.hover();await hasOptic("lens");return;}
  if(id==="separator"){await present(role("separator"));await hasOptic("edge");return;}
  if(id==="stepper"){await click(button("Next Step"));await hasOptic("selection");return;}
  if(id==="page-transition"){await click(button("ANALYTICS"));await hasOptic("page");return;}
  if(id==="car-smoke-page-transition"){const b=role("button","Trigger Ferrari drift page transition");await b.focus();await b.press("Enter");await hasOptic("anchor");return;}
  if(id==="branching-submenu"){await click(page.getByRole("button",{name:/Review/}).first());await hasOptic("panel");return;}
  if(id==="swipe-actions"){const more=page.getByRole("button",{name:/More actions/}).first();await more.focus();await more.press("Enter");await present(role("menu"));await page.keyboard.press("Escape");return;}
  if(id==="swipeable-list"){const item=target("panel");const box=await item.boundingBox();assert.ok(box);await page.mouse.move(box.x+box.width*.75,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width*.25,box.y+box.height/2,{steps:7});await page.mouse.up();await hasOptic("panel");return;}
  if(id==="hook-sidebar"){await page.locator('#scene button,#scene a').first().focus();await hasOptic("edge");return;}
  if(id==="gooey-nav"){await page.locator('#scene button,#scene a').first().focus();await hasOptic("selection");return;}
  if(id==="magnet-dock"||id==="mac-dock"){await first.hover();await first.focus();await hasOptic(id==="magnet-dock"?"lens":"anchor");return;}
  if(id==="linen-tab-button"){await first.focus();await first.press("Enter");await hasOptic("anchor");return;}
  throw Error("Missing interaction contract for "+id);
}
