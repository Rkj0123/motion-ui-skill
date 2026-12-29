// Build-time only. An installed component has no dependency on this program.
import { readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";
import ts from "typescript";

const graph = {};
const code = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
const css = new Set([".css", ".scss"]);
const scan = (dir) => {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, f.name);
    if (f.isDirectory()) { scan(p); continue; }
    if (!f.isFile() || !code.has(extname(p)) && !css.has(extname(p))) continue;
    const text = readFileSync(p, "utf8");
    const out = new Set();
    const add = s => { if (typeof s === "string" && s.length) out.add(s); };
    const addAsset = value => {
      if (!value || /^(?:[#/]|[a-z][a-z+.-]*:|var\()/i.test(value) && !value.startsWith("@/")) return;
      add(value.startsWith(".") || value.startsWith("@/") ? value : "./" + value);
    };
    if (css.has(extname(p))) {
      const clean = text.replace(/\/\*[\s\S]*?\*\//g, "");
      for (const m of clean.matchAll(/@import\s+(?:url\(\s*)?["']([^"']+)["']/g)) add(m[1]);
      for (const m of clean.matchAll(/(?<!@import\s)url\(\s*["']?([^\s'")]+)["']?\s*\)/g)) addAsset(m[1]);
    } else {
      const file = ts.createSourceFile(p, text, ts.ScriptTarget.Latest, false);
      function visit(n) {
        if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) add(n.moduleSpecifier?.text);
        else if (ts.isImportEqualsDeclaration(n) && ts.isExternalModuleReference(n.moduleReference)) add(n.moduleReference.expression.text);
        else if (ts.isImportTypeNode(n) && ts.isLiteralTypeNode(n.argument)) add(n.argument.literal.text);
        else if (ts.isCallExpression(n) && (n.expression.kind === ts.SyntaxKind.ImportKeyword || ts.isIdentifier(n.expression) && n.expression.text === "require")) {
          const a = n.arguments[0]; if (a && ts.isStringLiteralLike(a)) add(a.text);
        } else if (ts.isNewExpression(n) && ts.isIdentifier(n.expression) && n.expression.text === "URL" && n.arguments?.length === 2) {
          const [a,b] = n.arguments;
          if (ts.isStringLiteralLike(a) && ts.isPropertyAccessExpression(b) && ts.isMetaProperty(b.expression) && b.name.text === "url") addAsset(a.text);
        }
        ts.forEachChild(n, visit);
      }
      visit(file);
    }
    graph[p.replaceAll("\\", "/")] = [...out];
  }
};
for (const root of process.argv.slice(2)) scan(root);
process.stdout.write(JSON.stringify(graph));
