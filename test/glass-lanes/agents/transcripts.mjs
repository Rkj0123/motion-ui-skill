import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { act, close, get, h, render, root, server, stage } from "../inputs/setup.mjs";

try {
  const recipes = JSON.parse(readFileSync(root + "data/liquid-glass-lanes/agents.json", "utf8"));
  for (const [slug, recipe] of Object.entries(recipes)) {
    const file = "/components/previews/liquid-glass/glass-" + slug + ".preview.tsx";
    const fixture = await server.ssrLoadModule(file);
    const View = fixture[recipe.export + "Preview"];
    assert.equal(typeof View, "function", slug + " preview export");
    const html = renderToStaticMarkup(h(View));
    assert.ok(html.length > 40, slug + " preview renders");
  }
  const Prompt = await get("glass-prompt-input", "GlassPromptInput");
  const sent = [];
  await render(h(Prompt, { defaultValue: "Trace the build", onSubmit: value => sent.push(value) }));
  const editor = stage.querySelector("textarea");
  const glass = stage.querySelector("form [data-transcript-lens]");
  assert.ok(glass && editor);
  await act(() => stage.querySelector('[aria-label="Send prompt"]').click());
  assert.equal(sent.length, 1);
  await render(h(Prompt, { loading: true, onStop: () => sent.push("stop") }));
  assert.equal(stage.querySelector("textarea"), editor);
  assert.equal(stage.querySelector("form [data-transcript-lens]"), glass);
  assert.equal(glass.dataset.transcriptLens, "iris");
  await act(() => stage.querySelector('[aria-label="Stop generating"]').click());
  assert.equal(sent.at(-1), "stop");
  console.log("PASS: 28 agent previews, native submit/stop, persistent lens and editor");
} finally {
  await close();
}
