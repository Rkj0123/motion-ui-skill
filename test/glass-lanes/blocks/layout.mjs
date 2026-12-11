import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import postcss from "postcss";
import { renderToStaticMarkup } from "react-dom/server";
import { close, get, h, root } from "../inputs/setup.mjs";

try {
  const blockCss = "components/liquid-glass/lanes/";
  for (const relative of ["blocks/blocks.css", "agents/transcript-material.css", "cards/card-facet.css", "typography/ink-facet.module.css"]) {
    const parsed = postcss.parse(readFileSync(root + blockCss + relative, "utf8"));
    parsed.walkRules(rule => {
      if (!rule.selector.startsWith(":where(")) return;
      rule.walkDecls(/^(position|isolation|border-radius)$/, () => {
        assert.equal(rule.parent.name, "layer", rule.selector + " must allow explicit positioning utilities to win");
      });
    });
  }

  for (const layout of ["Glitch", "Magnetic", "Spotlight", "Stacked", "Terminal"]) {
    const NotFound = await get("glass-not-found", "GlassNotFound" + layout);
    const html = renderToStaticMarkup(h(NotFound, { homeHref: "/home", browseHref: "/browse" }));
    assert.equal(html.match(/data-block-glass="tab"/g)?.length, 2, layout + " glass actions");
    assert.match(html, /href="\/home"/);
    assert.match(html, /href="\/browse"/);
  }

  const Stats = await get("glass-stats-band", "GlassStatsBand");
  const html = renderToStaticMarkup(h(Stats, { stats: [{ label: "Shipments", value: 24 }] }));
  assert.match(html, /data-block-glass="strip"/, "bare stats have glass when a header is absent");
  assert.match(html, /Shipments/);
  console.log("PASS: default stats, all five recovery layouts, and overridable glass positioning");
} finally {
  await close();
}
