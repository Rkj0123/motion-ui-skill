import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const entries = Object.values(JSON.parse(readFileSync(resolve(root, "data/liquid-glass-lanes/backgrounds.json"), "utf8")));
const files = entries.flatMap(({ slug }) => [`components/liquid-glass/${slug}.tsx`, `components/previews/liquid-glass/${slug}.preview.tsx`]).map(x => resolve(root, x));
const local = createRequire(resolve(root, "package.json"));
const paper = local.resolve("@paper-design/shaders-react", { paths: [root, ...(process.env.SHADER_HOST ? [process.env.SHADER_HOST] : [])] });
const program = ts.createProgram(files, { jsx: ts.JsxEmit.ReactJSX, strict: true, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ES2023, esModuleInterop: true, skipLibCheck: true, baseUrl: root, paths: { "@/*": ["./*"], "@paper-design/shaders-react": [resolve(dirname(paper), "index.d.ts")] }, noEmit: true });
const diagnostics = ts.getPreEmitDiagnostics(program).filter(d => d.file && (files.includes(d.file.fileName) || d.file.fileName.includes("/lanes/backgrounds/")));
assert.equal(diagnostics.length, 0, ts.formatDiagnostics(diagnostics, { getCurrentDirectory: () => root, getCanonicalFileName: f => f, getNewLine: () => "\n" }));
console.log("PASS: 10 components and previews, strict types with installed shader declarations");
