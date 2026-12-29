import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { act, close, get, h, render, root, server, stage } from "../inputs/setup.mjs";

try {
  const cards = JSON.parse(readFileSync(root + "data/liquid-glass-lanes/cards.json", "utf8"));
  const source = JSON.parse(readFileSync(root + "catalog.json", "utf8")).components;
  const originals = Object.values(source).filter(entry => entry.category === "cards");
  const native = new Set(["tilt-card", "animated-badge"]);
  assert.equal(Object.keys(cards).length + native.size, originals.length);

  const failures = [];
  let rendered = 0;
  for (const original of originals) {
    if (native.has(original.slug)) continue;
    const entry = cards[original.slug];
    assert.ok(entry, original.slug + " registered");
    try {
      const module = await server.ssrLoadModule("/components/previews/liquid-glass/" + entry.slug + ".preview.tsx");
      const Demo = module[entry.export + "Preview"] ?? Object.values(module).find(value => typeof value === "function");
      assert.ok(Demo, "preview exports a component");
      const output = renderToStaticMarkup(h(Demo));
      assert.ok(output.length > 60, "preview has rendered markup");
      rendered++;
    } catch (error) {
      failures.push(original.slug + " " + error.message);
    }
  }
  assert.deepEqual(failures, [], "each card preview loads and renders");

  const WiFi = await get("glass-wifi-toggle", "GlassWiFiToggleWidget");
  await render(h(WiFi));
  const toggle = stage.querySelector('button[aria-label="Toggle Wi-Fi"]');
  const optic = stage.querySelector('[data-card-facet="seal"]');
  const oldPigment = optic.getAttribute("data-card-pigment");
  const oldState = toggle.getAttribute("aria-pressed");
  await act(() => toggle.click());
  assert.notEqual(toggle.getAttribute("aria-pressed"), oldState);
  assert.equal(stage.querySelector('[data-card-facet="seal"]'), optic, "the lens stays mounted across a toggle");
  assert.notEqual(optic.getAttribute("data-card-pigment"), oldPigment);
  await act(() => toggle.click());
  assert.equal(optic.getAttribute("data-card-pigment"), oldPigment, "quick reversal restores the original pigment");

  const Month = await get("glass-month-picker-calendar", "GlassMonthPickerCalendar");
  const dates = [];
  await render(h("div", null,
    h(Month, { defaultYear: 2026, defaultMonth: 3, defaultSelectedDay: 4, onSelect: value => dates.push(value) }),
    h(Month, { defaultYear: 2026, defaultMonth: 3, defaultSelectedDay: 6 })
  ));
  const [first, second] = stage.querySelectorAll('[data-slot="month-picker-calendar"]');
  const day = (calendar, n) => [...calendar.querySelectorAll("button[aria-pressed]")].find(el => el.textContent.trim() === String(n));
  await act(() => day(first, 12).click());
  await act(() => day(first, 7).click());
  assert.equal(dates.at(-1).getDate(), 7, "selection uses the native callback");
  assert.equal(first.querySelectorAll("[data-date-facet]").length, 1);
  assert.ok(day(first, 7).querySelector("[data-date-facet]"));
  assert.ok(day(second, 6).querySelector("[data-date-facet]"));

  const Earbuds = await get("glass-ios-earbuds", "GlassIosEarbudsWidget");
  await render(h("div", null, h(Earbuds), h(Earbuds)));
  const gradients = [...stage.querySelectorAll("linearGradient")].map(node => node.id);
  assert.equal(gradients.length, 4);
  assert.equal(new Set(gradients).size, gradients.length);
  console.log(`PASS: ${rendered} card previews, independent date selection, toggle reversal, and unique SVG gradients`);
} finally {
  await close();
}
